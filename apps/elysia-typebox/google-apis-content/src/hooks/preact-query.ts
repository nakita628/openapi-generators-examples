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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAccountstatusesKey() {
  return ['accountstatuses'] as const
}

export function getAccounttaxKey() {
  return ['accounttax'] as const
}

export function getDatafeedsKey() {
  return ['datafeeds'] as const
}

export function getDatafeedstatusesKey() {
  return ['datafeedstatuses'] as const
}

export function getLiasettingsKey() {
  return ['liasettings'] as const
}

export function getLocalinventoryKey() {
  return ['localinventory'] as const
}

export function getPosKey() {
  return ['pos'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getProductstatusesKey() {
  return ['productstatuses'] as const
}

export function getRegionalinventoryKey() {
  return ['regionalinventory'] as const
}

export function getReturnaddressKey() {
  return ['returnaddress'] as const
}

export function getReturnpolicyKey() {
  return ['returnpolicy'] as const
}

export function getShippingsettingsKey() {
  return ['shippingsettings'] as const
}

export function getCssGroupIdKey() {
  return ['{cssGroupId}'] as const
}

export function getMerchantIdKey() {
  return ['{merchantId}'] as const
}

export function getAccountsAuthinfoQueryKey() {
  return ['accounts', '/accounts/authinfo'] as const
}

export function getAccountsAuthinfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.authinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.authinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.authinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.authinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAuthinfoQueryKey>
  >({
    queryKey: getAccountsAuthinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.authinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAuthinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.authinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.authinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.authinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAuthinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.authinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsAuthinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsAuthinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.authinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.authinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.authinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAuthinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.authinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsAuthinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountsBatchMutationKey() {
  return ['accounts', '/accounts/batch', 'POST'] as const
}

export function getPostAccountsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.batch.post>[0]
      options?: Parameters<typeof client.accounts.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.batch.post>[0]
          options?: Parameters<typeof client.accounts.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdCredentialsMutationKey() {
  return ['accounts', '/accounts/{accountId}/credentials', 'POST'] as const
}

export function getPostAccountsAccountIdCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['credentials']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['credentials']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['credentials']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['credentials']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdCredentialsMutationOptions<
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

export function getAccountsAccountIdLabelsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/labels', params, keyArgs] as const
}

export function getAccountsAccountIdLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdLabelsQueryKey>
  >({
    queryKey: getAccountsAccountIdLabelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdLabelsMutationKey() {
  return ['accounts', '/accounts/{accountId}/labels', 'POST'] as const
}

export function getPostAccountsAccountIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAccountsAccountIdLabelsLabelIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/labels/{labelId}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['labels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).labels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdLabelsLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['labels']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['labels']>['delete']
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
  const mutationDefaults = getDeleteAccountsAccountIdLabelsLabelIdMutationOptions<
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

export function getPatchAccountsAccountIdLabelsLabelIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/labels/{labelId}', 'PATCH'] as const
}

export function getPatchAccountsAccountIdLabelsLabelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdLabelsLabelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).labels(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsAccountIdLabelsLabelIdMutationOptions<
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

export function getAccountsAccountIdReturncarrierQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/returncarrier', params] as const
}

export function getAccountsAccountIdReturncarrierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['returncarrier']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdReturncarrierQueryKey>
  >({
    queryKey: getAccountsAccountIdReturncarrierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .returncarrier.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdReturncarrier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdReturncarrierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['returncarrier']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdReturncarrierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdReturncarrier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdReturncarrierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['returncarrier']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdReturncarrierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdReturncarrierMutationKey() {
  return ['accounts', '/accounts/{accountId}/returncarrier', 'POST'] as const
}

export function getPostAccountsAccountIdReturncarrierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['returncarrier']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['returncarrier']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdReturncarrierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).returncarrier.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdReturncarrier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['returncarrier']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['returncarrier']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdReturncarrierMutationOptions<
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

export function getDeleteAccountsAccountIdReturncarrierCarrierAccountIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/returncarrier/{carrierAccountId}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdReturncarrierCarrierAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['returncarrier']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdReturncarrierCarrierAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .returncarrier(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdReturncarrierCarrierAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['returncarrier']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['delete']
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
  const mutationDefaults = getDeleteAccountsAccountIdReturncarrierCarrierAccountIdMutationOptions<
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

export function getPatchAccountsAccountIdReturncarrierCarrierAccountIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/returncarrier/{carrierAccountId}', 'PATCH'] as const
}

export function getPatchAccountsAccountIdReturncarrierCarrierAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['returncarrier']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdReturncarrierCarrierAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .returncarrier(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountsAccountIdReturncarrierCarrierAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['returncarrier']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['patch']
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
  const mutationDefaults = getPatchAccountsAccountIdReturncarrierCarrierAccountIdMutationOptions<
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

export function getPostAccountstatusesBatchMutationKey() {
  return ['accountstatuses', '/accountstatuses/batch', 'POST'] as const
}

export function getPostAccountstatusesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accountstatuses.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accountstatuses.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accountstatuses.batch.post>[0]
      options?: Parameters<typeof client.accountstatuses.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountstatusesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accountstatuses.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountstatusesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.accountstatuses.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.accountstatuses.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.accountstatuses.batch.post>[0]
          options?: Parameters<typeof client.accountstatuses.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountstatusesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccounttaxBatchMutationKey() {
  return ['accounttax', '/accounttax/batch', 'POST'] as const
}

export function getPostAccounttaxBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounttax.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounttax.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounttax.batch.post>[0]
      options?: Parameters<typeof client.accounttax.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccounttaxBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounttax.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccounttaxBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.accounttax.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounttax.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounttax.batch.post>[0]
          options?: Parameters<typeof client.accounttax.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccounttaxBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatafeedsBatchMutationKey() {
  return ['datafeeds', '/datafeeds/batch', 'POST'] as const
}

export function getPostDatafeedsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datafeeds.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datafeeds.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datafeeds.batch.post>[0]
      options?: Parameters<typeof client.datafeeds.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatafeedsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datafeeds.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatafeedsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datafeeds.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.datafeeds.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.datafeeds.batch.post>[0]
          options?: Parameters<typeof client.datafeeds.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatafeedsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatafeedstatusesBatchMutationKey() {
  return ['datafeedstatuses', '/datafeedstatuses/batch', 'POST'] as const
}

export function getPostDatafeedstatusesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datafeedstatuses.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.datafeedstatuses.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.datafeedstatuses.batch.post>[0]
      options?: Parameters<typeof client.datafeedstatuses.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatafeedstatusesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datafeedstatuses.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatafeedstatusesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datafeedstatuses.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.datafeedstatuses.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.datafeedstatuses.batch.post>[0]
          options?: Parameters<typeof client.datafeedstatuses.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatafeedstatusesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLiasettingsBatchMutationKey() {
  return ['liasettings', '/liasettings/batch', 'POST'] as const
}

export function getPostLiasettingsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.liasettings.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.liasettings.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.liasettings.batch.post>[0]
      options?: Parameters<typeof client.liasettings.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiasettingsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.liasettings.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLiasettingsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.liasettings.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.liasettings.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.liasettings.batch.post>[0]
          options?: Parameters<typeof client.liasettings.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiasettingsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiasettingsPosdataprovidersQueryKey() {
  return ['liasettings', '/liasettings/posdataproviders'] as const
}

export function getLiasettingsPosdataprovidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.liasettings.posdataproviders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiasettingsPosdataprovidersQueryKey>
  >({
    queryKey: getLiasettingsPosdataprovidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.liasettings.posdataproviders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLiasettingsPosdataproviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLiasettingsPosdataprovidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.liasettings.posdataproviders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLiasettingsPosdataprovidersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLiasettingsPosdataproviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLiasettingsPosdataprovidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.liasettings.posdataproviders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLiasettingsPosdataprovidersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLocalinventoryBatchMutationKey() {
  return ['localinventory', '/localinventory/batch', 'POST'] as const
}

export function getPostLocalinventoryBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.localinventory.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.localinventory.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.localinventory.batch.post>[0]
      options?: Parameters<typeof client.localinventory.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLocalinventoryBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.localinventory.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLocalinventoryBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.localinventory.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.localinventory.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.localinventory.batch.post>[0]
          options?: Parameters<typeof client.localinventory.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLocalinventoryBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPosBatchMutationKey() {
  return ['pos', '/pos/batch', 'POST'] as const
}

export function getPostPosBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pos.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pos.batch.post>[0]
      options?: Parameters<typeof client.pos.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPosBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pos.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPosBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pos.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pos.batch.post>[0]
          options?: Parameters<typeof client.pos.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPosBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProductsBatchMutationKey() {
  return ['products', '/products/batch', 'POST'] as const
}

export function getPostProductsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.products.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.products.batch.post>[0]
      options?: Parameters<typeof client.products.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProductsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.products.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.products.batch.post>[0]
          options?: Parameters<typeof client.products.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProductsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProductstatusesBatchMutationKey() {
  return ['productstatuses', '/productstatuses/batch', 'POST'] as const
}

export function getPostProductstatusesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.productstatuses.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.productstatuses.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.productstatuses.batch.post>[0]
      options?: Parameters<typeof client.productstatuses.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductstatusesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.productstatuses.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProductstatusesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.productstatuses.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.productstatuses.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.productstatuses.batch.post>[0]
          options?: Parameters<typeof client.productstatuses.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProductstatusesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRegionalinventoryBatchMutationKey() {
  return ['regionalinventory', '/regionalinventory/batch', 'POST'] as const
}

export function getPostRegionalinventoryBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.regionalinventory.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.regionalinventory.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.regionalinventory.batch.post>[0]
      options?: Parameters<typeof client.regionalinventory.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegionalinventoryBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.regionalinventory.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegionalinventoryBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.regionalinventory.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.regionalinventory.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.regionalinventory.batch.post>[0]
          options?: Parameters<typeof client.regionalinventory.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegionalinventoryBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReturnaddressBatchMutationKey() {
  return ['returnaddress', '/returnaddress/batch', 'POST'] as const
}

export function getPostReturnaddressBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.returnaddress.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.returnaddress.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.returnaddress.batch.post>[0]
      options?: Parameters<typeof client.returnaddress.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReturnaddressBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.returnaddress.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReturnaddressBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.returnaddress.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.returnaddress.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.returnaddress.batch.post>[0]
          options?: Parameters<typeof client.returnaddress.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReturnaddressBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReturnpolicyBatchMutationKey() {
  return ['returnpolicy', '/returnpolicy/batch', 'POST'] as const
}

export function getPostReturnpolicyBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.returnpolicy.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.returnpolicy.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.returnpolicy.batch.post>[0]
      options?: Parameters<typeof client.returnpolicy.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReturnpolicyBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.returnpolicy.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReturnpolicyBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.returnpolicy.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.returnpolicy.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.returnpolicy.batch.post>[0]
          options?: Parameters<typeof client.returnpolicy.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReturnpolicyBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostShippingsettingsBatchMutationKey() {
  return ['shippingsettings', '/shippingsettings/batch', 'POST'] as const
}

export function getPostShippingsettingsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shippingsettings.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.shippingsettings.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.shippingsettings.batch.post>[0]
      options?: Parameters<typeof client.shippingsettings.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShippingsettingsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shippingsettings.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShippingsettingsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.shippingsettings.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.shippingsettings.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.shippingsettings.batch.post>[0]
          options?: Parameters<typeof client.shippingsettings.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShippingsettingsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCssGroupIdCssesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['csses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{cssGroupId}', '/{cssGroupId}/csses', params, keyArgs] as const
}

export function getCssGroupIdCssesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['csses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCssGroupIdCssesQueryKey>
  >({
    queryKey: getCssGroupIdCssesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).csses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCssGroupIdCsses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCssGroupIdCssesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['csses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCssGroupIdCssesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCssGroupIdCsses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCssGroupIdCssesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['csses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCssGroupIdCssesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCssGroupIdCssesCssDomainIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['csses']>[0],
) {
  return ['{cssGroupId}', '/{cssGroupId}/csses/{cssDomainId}', params, params2] as const
}

export function getCssGroupIdCssesCssDomainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['csses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['csses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCssGroupIdCssesCssDomainIdQueryKey>
  >({
    queryKey: getCssGroupIdCssesCssDomainIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .csses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCssGroupIdCssesCssDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['csses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCssGroupIdCssesCssDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['csses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCssGroupIdCssesCssDomainIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCssGroupIdCssesCssDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['csses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCssGroupIdCssesCssDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['csses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCssGroupIdCssesCssDomainIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCssGroupIdCssesCssDomainIdUpdatelabelsMutationKey() {
  return ['{cssGroupId}', '/{cssGroupId}/csses/{cssDomainId}/updatelabels', 'POST'] as const
}

export function getPostCssGroupIdCssesCssDomainIdUpdatelabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['csses']>['updatelabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['csses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['updatelabels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['csses']>['updatelabels']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['csses']>['updatelabels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCssGroupIdCssesCssDomainIdUpdatelabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).csses(params2).updatelabels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCssGroupIdCssesCssDomainIdUpdatelabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['csses']>['updatelabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['csses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['csses']>['updatelabels']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['csses']>['updatelabels']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['csses']>['updatelabels']['post']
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
  const mutationDefaults = getPostCssGroupIdCssesCssDomainIdUpdatelabelsMutationOptions<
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

export function getMerchantIdAccountsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/accounts', params, keyArgs] as const
}

export function getMerchantIdAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdAccountsQueryKey>
  >({
    queryKey: getMerchantIdAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMerchantIdAccountsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMerchantIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMerchantIdAccountsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMerchantIdAccountsMutationKey() {
  return ['{merchantId}', '/{merchantId}/accounts', 'POST'] as const
}

export function getPostMerchantIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['accounts']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['accounts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['accounts']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['accounts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdAccountsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMerchantIdAccountsAccountIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}', params, params2, keyArgs] as const
}

export function getMerchantIdAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdAccountsAccountIdQueryKey>
  >({
    queryKey: getMerchantIdAccountsAccountIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .accounts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdAccountsAccountIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdAccountsAccountIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMerchantIdAccountsAccountIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}', 'PUT'] as const
}

export function getPutMerchantIdAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMerchantIdAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).accounts(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMerchantIdAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMerchantIdAccountsAccountIdMutationOptions<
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

export function getDeleteMerchantIdAccountsAccountIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}', 'DELETE'] as const
}

export function getDeleteMerchantIdAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).accounts(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMerchantIdAccountsAccountIdMutationOptions<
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

export function getPostMerchantIdAccountsAccountIdClaimwebsiteMutationKey() {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}/claimwebsite', 'POST'] as const
}

export function getPostMerchantIdAccountsAccountIdClaimwebsiteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdAccountsAccountIdClaimwebsiteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .accounts(params2)
        .claimwebsite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdAccountsAccountIdClaimwebsite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']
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
  const mutationDefaults = getPostMerchantIdAccountsAccountIdClaimwebsiteMutationOptions<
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

export function getPostMerchantIdAccountsAccountIdLinkMutationKey() {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}/link', 'POST'] as const
}

export function getPostMerchantIdAccountsAccountIdLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdAccountsAccountIdLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).accounts(params2).link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdAccountsAccountIdLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdAccountsAccountIdLinkMutationOptions<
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

export function getMerchantIdAccountsAccountIdListlinksQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/accounts/{accountId}/listlinks',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantIdAccountsAccountIdListlinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdAccountsAccountIdListlinksQueryKey>
  >({
    queryKey: getMerchantIdAccountsAccountIdListlinksQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .accounts(params2)
        .listlinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdAccountsAccountIdListlinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccountsAccountIdListlinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdAccountsAccountIdListlinksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdAccountsAccountIdListlinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccountsAccountIdListlinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdAccountsAccountIdListlinksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdAccountsAccountIdRequestphoneverificationMutationKey() {
  return [
    '{merchantId}',
    '/{merchantId}/accounts/{accountId}/requestphoneverification',
    'POST',
  ] as const
}

export function getPostMerchantIdAccountsAccountIdRequestphoneverificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['accounts']>['requestphoneverification']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['accounts']>['requestphoneverification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['accounts']>['requestphoneverification']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['accounts']>['requestphoneverification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdAccountsAccountIdRequestphoneverificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .accounts(params2)
        .requestphoneverification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdAccountsAccountIdRequestphoneverification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['accounts']>['requestphoneverification']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['accounts']>['requestphoneverification']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['accounts']>['requestphoneverification']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['accounts']>['requestphoneverification']['post']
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
    getPostMerchantIdAccountsAccountIdRequestphoneverificationMutationOptions<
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

export function getPostMerchantIdAccountsAccountIdUpdatelabelsMutationKey() {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}/updatelabels', 'POST'] as const
}

export function getPostMerchantIdAccountsAccountIdUpdatelabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['updatelabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['updatelabels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['updatelabels']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['accounts']>['updatelabels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdAccountsAccountIdUpdatelabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .accounts(params2)
        .updatelabels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdAccountsAccountIdUpdatelabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['updatelabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['updatelabels']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['accounts']>['updatelabels']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['accounts']>['updatelabels']['post']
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
  const mutationDefaults = getPostMerchantIdAccountsAccountIdUpdatelabelsMutationOptions<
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

export function getPostMerchantIdAccountsAccountIdVerifyphonenumberMutationKey() {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}/verifyphonenumber', 'POST'] as const
}

export function getPostMerchantIdAccountsAccountIdVerifyphonenumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['verifyphonenumber']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['verifyphonenumber']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['accounts']>['verifyphonenumber']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['accounts']>['verifyphonenumber']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdAccountsAccountIdVerifyphonenumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .accounts(params2)
        .verifyphonenumber.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdAccountsAccountIdVerifyphonenumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['verifyphonenumber']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['accounts']>['verifyphonenumber']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['accounts']>['verifyphonenumber']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['accounts']>['verifyphonenumber']['post']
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
  const mutationDefaults = getPostMerchantIdAccountsAccountIdVerifyphonenumberMutationOptions<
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

export function getMerchantIdAccountstatusesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['accountstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/accountstatuses', params, keyArgs] as const
}

export function getMerchantIdAccountstatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['accountstatuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdAccountstatusesQueryKey>
  >({
    queryKey: getMerchantIdAccountstatusesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).accountstatuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdAccountstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccountstatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['accountstatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdAccountstatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdAccountstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccountstatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['accountstatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdAccountstatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdAccountstatusesAccountIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accountstatuses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/accountstatuses/{accountId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantIdAccountstatusesAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accountstatuses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdAccountstatusesAccountIdQueryKey>
  >({
    queryKey: getMerchantIdAccountstatusesAccountIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .accountstatuses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdAccountstatusesAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accountstatuses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccountstatusesAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdAccountstatusesAccountIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdAccountstatusesAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accountstatuses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccountstatusesAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdAccountstatusesAccountIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdAccounttaxQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['accounttax']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/accounttax', params, keyArgs] as const
}

export function getMerchantIdAccounttaxQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['accounttax']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdAccounttaxQueryKey>
  >({
    queryKey: getMerchantIdAccounttaxQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).accounttax.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdAccounttax<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccounttaxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['accounttax']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdAccounttaxQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdAccounttax<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccounttaxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['accounttax']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdAccounttaxQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdAccounttaxAccountIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounttax']>[0],
) {
  return ['{merchantId}', '/{merchantId}/accounttax/{accountId}', params, params2] as const
}

export function getMerchantIdAccounttaxAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounttax']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdAccounttaxAccountIdQueryKey>
  >({
    queryKey: getMerchantIdAccounttaxAccountIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .accounttax(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdAccounttaxAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounttax']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccounttaxAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdAccounttaxAccountIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdAccounttaxAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounttax']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdAccounttaxAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdAccounttaxAccountIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMerchantIdAccounttaxAccountIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/accounttax/{accountId}', 'PUT'] as const
}

export function getPutMerchantIdAccounttaxAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounttax']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMerchantIdAccounttaxAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).accounttax(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMerchantIdAccounttaxAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounttax']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMerchantIdAccounttaxAccountIdMutationOptions<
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

export function getMerchantIdBuyongoogleprogramsRegionCodeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/buyongoogleprograms/{regionCode}',
    params,
    params2,
  ] as const
}

export function getMerchantIdBuyongoogleprogramsRegionCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdBuyongoogleprogramsRegionCodeQueryKey>
  >({
    queryKey: getMerchantIdBuyongoogleprogramsRegionCodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .buyongoogleprograms(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdBuyongoogleprogramsRegionCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdBuyongoogleprogramsRegionCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdBuyongoogleprogramsRegionCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdBuyongoogleprogramsRegionCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdBuyongoogleprogramsRegionCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdBuyongoogleprogramsRegionCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMerchantIdBuyongoogleprogramsRegionCodeMutationKey() {
  return ['{merchantId}', '/{merchantId}/buyongoogleprograms/{regionCode}', 'PATCH'] as const
}

export function getPatchMerchantIdBuyongoogleprogramsRegionCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantIdBuyongoogleprogramsRegionCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).buyongoogleprograms(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantIdBuyongoogleprogramsRegionCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']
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
  const mutationDefaults = getPatchMerchantIdBuyongoogleprogramsRegionCodeMutationOptions<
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

export function getPostMerchantIdBuyongoogleprogramsRegionCodeActivateMutationKey() {
  return [
    '{merchantId}',
    '/{merchantId}/buyongoogleprograms/{regionCode}/activate',
    'POST',
  ] as const
}

export function getPostMerchantIdBuyongoogleprogramsRegionCodeActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['activate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['activate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdBuyongoogleprogramsRegionCodeActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .buyongoogleprograms(params2)
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdBuyongoogleprogramsRegionCodeActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['activate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['activate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['activate']['post']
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
  const mutationDefaults = getPostMerchantIdBuyongoogleprogramsRegionCodeActivateMutationOptions<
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

export function getPostMerchantIdBuyongoogleprogramsRegionCodeOnboardMutationKey() {
  return ['{merchantId}', '/{merchantId}/buyongoogleprograms/{regionCode}/onboard', 'POST'] as const
}

export function getPostMerchantIdBuyongoogleprogramsRegionCodeOnboardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['onboard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['onboard']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['onboard']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['onboard']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdBuyongoogleprogramsRegionCodeOnboardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .buyongoogleprograms(params2)
        .onboard.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdBuyongoogleprogramsRegionCodeOnboard<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['onboard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['onboard']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['onboard']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['onboard']['post']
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
  const mutationDefaults = getPostMerchantIdBuyongoogleprogramsRegionCodeOnboardMutationOptions<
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

export function getPostMerchantIdBuyongoogleprogramsRegionCodePauseMutationKey() {
  return ['{merchantId}', '/{merchantId}/buyongoogleprograms/{regionCode}/pause', 'POST'] as const
}

export function getPostMerchantIdBuyongoogleprogramsRegionCodePauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdBuyongoogleprogramsRegionCodePauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .buyongoogleprograms(params2)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdBuyongoogleprogramsRegionCodePause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['pause']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['pause']['post']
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
  const mutationDefaults = getPostMerchantIdBuyongoogleprogramsRegionCodePauseMutationOptions<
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

export function getPostMerchantIdBuyongoogleprogramsRegionCodeRequestreviewMutationKey() {
  return [
    '{merchantId}',
    '/{merchantId}/buyongoogleprograms/{regionCode}/requestreview',
    'POST',
  ] as const
}

export function getPostMerchantIdBuyongoogleprogramsRegionCodeRequestreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['requestreview']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['requestreview']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['requestreview']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['requestreview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdBuyongoogleprogramsRegionCodeRequestreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .buyongoogleprograms(params2)
        .requestreview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdBuyongoogleprogramsRegionCodeRequestreview<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['requestreview']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['requestreview']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['requestreview']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['requestreview']['post']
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
    getPostMerchantIdBuyongoogleprogramsRegionCodeRequestreviewMutationOptions<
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

export function getMerchantIdCollectionsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/collections', params, keyArgs] as const
}

export function getMerchantIdCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdCollectionsQueryKey>
  >({
    queryKey: getMerchantIdCollectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdCollectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdCollectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdCollectionsMutationKey() {
  return ['{merchantId}', '/{merchantId}/collections', 'POST'] as const
}

export function getPostMerchantIdCollectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['collections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['collections']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['collections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdCollections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['collections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['collections']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['collections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdCollectionsMutationOptions<TError, TOnMutateResult>(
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

export function getMerchantIdCollectionsCollectionIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collections']>[0],
) {
  return ['{merchantId}', '/{merchantId}/collections/{collectionId}', params, params2] as const
}

export function getMerchantIdCollectionsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collections']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['collections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdCollectionsCollectionIdQueryKey>
  >({
    queryKey: getMerchantIdCollectionsCollectionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .collections(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdCollectionsCollectionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdCollectionsCollectionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantIdCollectionsCollectionIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/collections/{collectionId}', 'DELETE'] as const
}

export function getDeleteMerchantIdCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['collections']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['collections']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).collections(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['collections']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['collections']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMerchantIdCollectionsCollectionIdMutationOptions<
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

export function getMerchantIdCollectionstatusesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['collectionstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/collectionstatuses', params, keyArgs] as const
}

export function getMerchantIdCollectionstatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['collectionstatuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdCollectionstatusesQueryKey>
  >({
    queryKey: getMerchantIdCollectionstatusesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).collectionstatuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdCollectionstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdCollectionstatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['collectionstatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdCollectionstatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdCollectionstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdCollectionstatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['collectionstatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdCollectionstatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdCollectionstatusesCollectionIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collectionstatuses']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/collectionstatuses/{collectionId}',
    params,
    params2,
  ] as const
}

export function getMerchantIdCollectionstatusesCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collectionstatuses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdCollectionstatusesCollectionIdQueryKey>
  >({
    queryKey: getMerchantIdCollectionstatusesCollectionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .collectionstatuses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdCollectionstatusesCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collectionstatuses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdCollectionstatusesCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdCollectionstatusesCollectionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdCollectionstatusesCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collectionstatuses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdCollectionstatusesCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdCollectionstatusesCollectionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdConversionsourcesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['conversionsources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/conversionsources', params, keyArgs] as const
}

export function getMerchantIdConversionsourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['conversionsources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdConversionsourcesQueryKey>
  >({
    queryKey: getMerchantIdConversionsourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).conversionsources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdConversionsources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdConversionsourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['conversionsources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdConversionsourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdConversionsources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdConversionsourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['conversionsources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdConversionsourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdConversionsourcesMutationKey() {
  return ['{merchantId}', '/{merchantId}/conversionsources', 'POST'] as const
}

export function getPostMerchantIdConversionsourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['conversionsources']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['conversionsources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdConversionsourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).conversionsources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdConversionsources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['conversionsources']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['conversionsources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdConversionsourcesMutationOptions<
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

export function getMerchantIdConversionsourcesConversionSourceIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['conversionsources']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/conversionsources/{conversionSourceId}',
    params,
    params2,
  ] as const
}

export function getMerchantIdConversionsourcesConversionSourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['conversionsources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdConversionsourcesConversionSourceIdQueryKey>
  >({
    queryKey: getMerchantIdConversionsourcesConversionSourceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .conversionsources(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdConversionsourcesConversionSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['conversionsources']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdConversionsourcesConversionSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdConversionsourcesConversionSourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdConversionsourcesConversionSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['conversionsources']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdConversionsourcesConversionSourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdConversionsourcesConversionSourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantIdConversionsourcesConversionSourceIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/conversionsources/{conversionSourceId}', 'DELETE'] as const
}

export function getDeleteMerchantIdConversionsourcesConversionSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['conversionsources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdConversionsourcesConversionSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).conversionsources(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdConversionsourcesConversionSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['conversionsources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['conversionsources']>['delete']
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
  const mutationDefaults = getDeleteMerchantIdConversionsourcesConversionSourceIdMutationOptions<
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

export function getPatchMerchantIdConversionsourcesConversionSourceIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/conversionsources/{conversionSourceId}', 'PATCH'] as const
}

export function getPatchMerchantIdConversionsourcesConversionSourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['conversionsources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantIdConversionsourcesConversionSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).conversionsources(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantIdConversionsourcesConversionSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['conversionsources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['conversionsources']>['patch']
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
  const mutationDefaults = getPatchMerchantIdConversionsourcesConversionSourceIdMutationOptions<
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

export function getMerchantIdDatafeedsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['datafeeds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/datafeeds', params, keyArgs] as const
}

export function getMerchantIdDatafeedsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['datafeeds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdDatafeedsQueryKey>
  >({
    queryKey: getMerchantIdDatafeedsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).datafeeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdDatafeeds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdDatafeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['datafeeds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdDatafeedsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdDatafeeds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdDatafeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['datafeeds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdDatafeedsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdDatafeedsMutationKey() {
  return ['{merchantId}', '/{merchantId}/datafeeds', 'POST'] as const
}

export function getPostMerchantIdDatafeedsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['datafeeds']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['datafeeds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdDatafeedsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).datafeeds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdDatafeeds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['datafeeds']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['datafeeds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdDatafeedsMutationOptions<TError, TOnMutateResult>(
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

export function getMerchantIdDatafeedsDatafeedIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
) {
  return ['{merchantId}', '/{merchantId}/datafeeds/{datafeedId}', params, params2] as const
}

export function getMerchantIdDatafeedsDatafeedIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdDatafeedsDatafeedIdQueryKey>
  >({
    queryKey: getMerchantIdDatafeedsDatafeedIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .datafeeds(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdDatafeedsDatafeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdDatafeedsDatafeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdDatafeedsDatafeedIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdDatafeedsDatafeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdDatafeedsDatafeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdDatafeedsDatafeedIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMerchantIdDatafeedsDatafeedIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/datafeeds/{datafeedId}', 'PUT'] as const
}

export function getPutMerchantIdDatafeedsDatafeedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMerchantIdDatafeedsDatafeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).datafeeds(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMerchantIdDatafeedsDatafeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMerchantIdDatafeedsDatafeedIdMutationOptions<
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

export function getDeleteMerchantIdDatafeedsDatafeedIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/datafeeds/{datafeedId}', 'DELETE'] as const
}

export function getDeleteMerchantIdDatafeedsDatafeedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdDatafeedsDatafeedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).datafeeds(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdDatafeedsDatafeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMerchantIdDatafeedsDatafeedIdMutationOptions<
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

export function getPostMerchantIdDatafeedsDatafeedIdFetchNowMutationKey() {
  return ['{merchantId}', '/{merchantId}/datafeeds/{datafeedId}/fetchNow', 'POST'] as const
}

export function getPostMerchantIdDatafeedsDatafeedIdFetchNowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdDatafeedsDatafeedIdFetchNowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).datafeeds(params2).fetchNow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdDatafeedsDatafeedIdFetchNow<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']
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
  const mutationDefaults = getPostMerchantIdDatafeedsDatafeedIdFetchNowMutationOptions<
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

export function getMerchantIdDatafeedstatusesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['datafeedstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/datafeedstatuses', params, keyArgs] as const
}

export function getMerchantIdDatafeedstatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['datafeedstatuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdDatafeedstatusesQueryKey>
  >({
    queryKey: getMerchantIdDatafeedstatusesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).datafeedstatuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdDatafeedstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdDatafeedstatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['datafeedstatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdDatafeedstatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdDatafeedstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdDatafeedstatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['datafeedstatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdDatafeedstatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdDatafeedstatusesDatafeedIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeedstatuses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/datafeedstatuses/{datafeedId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantIdDatafeedstatusesDatafeedIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeedstatuses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdDatafeedstatusesDatafeedIdQueryKey>
  >({
    queryKey: getMerchantIdDatafeedstatusesDatafeedIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .datafeedstatuses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdDatafeedstatusesDatafeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeedstatuses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdDatafeedstatusesDatafeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdDatafeedstatusesDatafeedIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdDatafeedstatusesDatafeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeedstatuses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdDatafeedstatusesDatafeedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdDatafeedstatusesDatafeedIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdFreelistingsprogramQueryKey(params: Parameters<typeof client>[0]) {
  return ['{merchantId}', '/{merchantId}/freelistingsprogram', params] as const
}

export function getMerchantIdFreelistingsprogramQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['freelistingsprogram']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdFreelistingsprogramQueryKey>
  >({
    queryKey: getMerchantIdFreelistingsprogramQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).freelistingsprogram.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdFreelistingsprogram<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdFreelistingsprogramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['freelistingsprogram']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdFreelistingsprogramQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdFreelistingsprogram<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdFreelistingsprogramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['freelistingsprogram']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdFreelistingsprogramQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdFreelistingsprogramRequestreviewMutationKey() {
  return ['{merchantId}', '/{merchantId}/freelistingsprogram/requestreview', 'POST'] as const
}

export function getPostMerchantIdFreelistingsprogramRequestreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['freelistingsprogram']['requestreview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client>['freelistingsprogram']['requestreview']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['freelistingsprogram']['requestreview']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client>['freelistingsprogram']['requestreview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdFreelistingsprogramRequestreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).freelistingsprogram.requestreview.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdFreelistingsprogramRequestreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['freelistingsprogram']['requestreview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client>['freelistingsprogram']['requestreview']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client>['freelistingsprogram']['requestreview']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client>['freelistingsprogram']['requestreview']['post']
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
  const mutationDefaults = getPostMerchantIdFreelistingsprogramRequestreviewMutationOptions<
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

export function getMerchantIdLiasettingsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['liasettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/liasettings', params, keyArgs] as const
}

export function getMerchantIdLiasettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['liasettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdLiasettingsQueryKey>
  >({
    queryKey: getMerchantIdLiasettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).liasettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdLiasettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdLiasettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['liasettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdLiasettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdLiasettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdLiasettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['liasettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdLiasettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdLiasettingsAccountIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
) {
  return ['{merchantId}', '/{merchantId}/liasettings/{accountId}', params, params2] as const
}

export function getMerchantIdLiasettingsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdLiasettingsAccountIdQueryKey>
  >({
    queryKey: getMerchantIdLiasettingsAccountIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .liasettings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdLiasettingsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdLiasettingsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdLiasettingsAccountIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdLiasettingsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdLiasettingsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdLiasettingsAccountIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMerchantIdLiasettingsAccountIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/liasettings/{accountId}', 'PUT'] as const
}

export function getPutMerchantIdLiasettingsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMerchantIdLiasettingsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).liasettings(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMerchantIdLiasettingsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMerchantIdLiasettingsAccountIdMutationOptions<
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

export function getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/liasettings/{accountId}/accessiblegmbaccounts',
    params,
    params2,
  ] as const
}

export function getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryKey>
  >({
    queryKey: getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .liasettings(params2)
        .accessiblegmbaccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdLiasettingsAccountIdAccessiblegmbaccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdLiasettingsAccountIdAccessiblegmbaccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdLiasettingsAccountIdRequestgmbaccessMutationKey() {
  return ['{merchantId}', '/{merchantId}/liasettings/{accountId}/requestgmbaccess', 'POST'] as const
}

export function getPostMerchantIdLiasettingsAccountIdRequestgmbaccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdLiasettingsAccountIdRequestgmbaccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .liasettings(params2)
        .requestgmbaccess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdLiasettingsAccountIdRequestgmbaccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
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
  const mutationDefaults = getPostMerchantIdLiasettingsAccountIdRequestgmbaccessMutationOptions<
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

export function getPostMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryMutationKey() {
  return [
    '{merchantId}',
    '/{merchantId}/liasettings/{accountId}/requestinventoryverification/{country}',
    'POST',
  ] as const
}

export function getPostMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .liasettings(params2)
        .requestinventoryverification(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdLiasettingsAccountIdRequestinventoryverificationCountry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
            >['post']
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
    getPostMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryMutationOptions<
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

export function getPostMerchantIdLiasettingsAccountIdSetinventoryverificationcontactMutationKey() {
  return [
    '{merchantId}',
    '/{merchantId}/liasettings/{accountId}/setinventoryverificationcontact',
    'POST',
  ] as const
}

export function getPostMerchantIdLiasettingsAccountIdSetinventoryverificationcontactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['liasettings']
        >['setinventoryverificationcontact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['liasettings']
          >['setinventoryverificationcontact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client>['liasettings']
        >['setinventoryverificationcontact']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client>['liasettings']
        >['setinventoryverificationcontact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdLiasettingsAccountIdSetinventoryverificationcontactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .liasettings(params2)
        .setinventoryverificationcontact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdLiasettingsAccountIdSetinventoryverificationcontact<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['liasettings']
        >['setinventoryverificationcontact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client>['liasettings']
              >['setinventoryverificationcontact']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client>['liasettings']
            >['setinventoryverificationcontact']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client>['liasettings']
            >['setinventoryverificationcontact']['post']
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
    getPostMerchantIdLiasettingsAccountIdSetinventoryverificationcontactMutationOptions<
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

export function getPostMerchantIdLiasettingsAccountIdSetposdataproviderMutationKey() {
  return [
    '{merchantId}',
    '/{merchantId}/liasettings/{accountId}/setposdataprovider',
    'POST',
  ] as const
}

export function getPostMerchantIdLiasettingsAccountIdSetposdataproviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdLiasettingsAccountIdSetposdataproviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .liasettings(params2)
        .setposdataprovider.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdLiasettingsAccountIdSetposdataprovider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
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
  const mutationDefaults = getPostMerchantIdLiasettingsAccountIdSetposdataproviderMutationOptions<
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

export function getPostMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceMutationKey() {
  return [
    '{merchantId}',
    '/{merchantId}/orderinvoices/{orderId}/createChargeInvoice',
    'POST',
  ] as const
}

export function getPostMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderinvoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orderinvoices(params2)
        .createChargeInvoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrderinvoicesOrderIdCreateChargeInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderinvoices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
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
  const mutationDefaults = getPostMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceMutationOptions<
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

export function getPostMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceMutationKey() {
  return [
    '{merchantId}',
    '/{merchantId}/orderinvoices/{orderId}/createRefundInvoice',
    'POST',
  ] as const
}

export function getPostMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderinvoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orderinvoices(params2)
        .createRefundInvoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrderinvoicesOrderIdCreateRefundInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderinvoices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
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
  const mutationDefaults = getPostMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceMutationOptions<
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

export function getMerchantIdOrderreportsDisbursementsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['orderreports']['disbursements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/orderreports/disbursements', params, keyArgs] as const
}

export function getMerchantIdOrderreportsDisbursementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['orderreports']['disbursements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdOrderreportsDisbursementsQueryKey>
  >({
    queryKey: getMerchantIdOrderreportsDisbursementsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).orderreports.disbursements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdOrderreportsDisbursements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrderreportsDisbursementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['orderreports']['disbursements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdOrderreportsDisbursementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdOrderreportsDisbursements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrderreportsDisbursementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['orderreports']['disbursements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdOrderreportsDisbursementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['orderreports']['disbursements']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/orderreports/disbursements/{disbursementId}/transactions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['orderreports']['disbursements']
        >['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['orderreports']['disbursements']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['orderreports']['disbursements']>['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['orderreports']['disbursements']
          >['transactions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryKey>
  >({
    queryKey: getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .orderreports.disbursements(params2)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdOrderreportsDisbursementsDisbursementIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['orderreports']['disbursements']
        >['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['orderreports']['disbursements']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client>['orderreports']['disbursements']
              >['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['orderreports']['disbursements']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdOrderreportsDisbursementsDisbursementIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['orderreports']['disbursements']
        >['transactions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['orderreports']['disbursements']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client>['orderreports']['disbursements']
              >['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['orderreports']['disbursements']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdOrderreturnsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['orderreturns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/orderreturns', params, keyArgs] as const
}

export function getMerchantIdOrderreturnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['orderreturns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdOrderreturnsQueryKey>
  >({
    queryKey: getMerchantIdOrderreturnsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).orderreturns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdOrderreturns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrderreturnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['orderreturns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdOrderreturnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdOrderreturns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrderreturnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['orderreturns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdOrderreturnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdOrderreturnsCreateOrderReturnMutationKey() {
  return ['{merchantId}', '/{merchantId}/orderreturns/createOrderReturn', 'POST'] as const
}

export function getPostMerchantIdOrderreturnsCreateOrderReturnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['orderreturns']['createOrderReturn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['createOrderReturn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['orderreturns']['createOrderReturn']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client>['orderreturns']['createOrderReturn']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrderreturnsCreateOrderReturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).orderreturns.createOrderReturn.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrderreturnsCreateOrderReturn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['orderreturns']['createOrderReturn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client>['orderreturns']['createOrderReturn']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client>['orderreturns']['createOrderReturn']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client>['orderreturns']['createOrderReturn']['post']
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
  const mutationDefaults = getPostMerchantIdOrderreturnsCreateOrderReturnMutationOptions<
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

export function getMerchantIdOrderreturnsReturnIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
) {
  return ['{merchantId}', '/{merchantId}/orderreturns/{returnId}', params, params2] as const
}

export function getMerchantIdOrderreturnsReturnIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdOrderreturnsReturnIdQueryKey>
  >({
    queryKey: getMerchantIdOrderreturnsReturnIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .orderreturns(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdOrderreturnsReturnId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrderreturnsReturnIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdOrderreturnsReturnIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdOrderreturnsReturnId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrderreturnsReturnIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdOrderreturnsReturnIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdOrderreturnsReturnIdAcknowledgeMutationKey() {
  return ['{merchantId}', '/{merchantId}/orderreturns/{returnId}/acknowledge', 'POST'] as const
}

export function getPostMerchantIdOrderreturnsReturnIdAcknowledgeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['acknowledge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['acknowledge']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['orderreturns']>['acknowledge']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orderreturns']>['acknowledge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrderreturnsReturnIdAcknowledgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orderreturns(params2)
        .acknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrderreturnsReturnIdAcknowledge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['acknowledge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['acknowledge']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orderreturns']>['acknowledge']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orderreturns']>['acknowledge']['post']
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
  const mutationDefaults = getPostMerchantIdOrderreturnsReturnIdAcknowledgeMutationOptions<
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

export function getPostMerchantIdOrderreturnsReturnIdLabelsMutationKey() {
  return ['{merchantId}', '/{merchantId}/orderreturns/{returnId}/labels', 'POST'] as const
}

export function getPostMerchantIdOrderreturnsReturnIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['labels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orderreturns']>['labels']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orderreturns']>['labels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrderreturnsReturnIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).orderreturns(params2).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrderreturnsReturnIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['labels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['labels']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orderreturns']>['labels']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orderreturns']>['labels']['post']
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
  const mutationDefaults = getPostMerchantIdOrderreturnsReturnIdLabelsMutationOptions<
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

export function getPostMerchantIdOrderreturnsReturnIdProcessMutationKey() {
  return ['{merchantId}', '/{merchantId}/orderreturns/{returnId}/process', 'POST'] as const
}

export function getPostMerchantIdOrderreturnsReturnIdProcessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['process']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['process']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orderreturns']>['process']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orderreturns']>['process']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrderreturnsReturnIdProcessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).orderreturns(params2).process.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrderreturnsReturnIdProcess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['process']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['process']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orderreturns']>['process']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orderreturns']>['process']['post']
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
  const mutationDefaults = getPostMerchantIdOrderreturnsReturnIdProcessMutationOptions<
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

export function getMerchantIdOrdersQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/orders', params, keyArgs] as const
}

export function getMerchantIdOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['orders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdOrdersQueryKey>
  >({
    queryKey: getMerchantIdOrdersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMerchantIdOrdersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMerchantIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMerchantIdOrdersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMerchantIdOrdersOrderIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}', params, params2] as const
}

export function getMerchantIdOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdOrdersOrderIdQueryKey>
  >({
    queryKey: getMerchantIdOrdersOrderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdOrdersOrderIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdOrdersOrderIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdOrdersOrderIdAcknowledgeMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/acknowledge', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdAcknowledgeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdAcknowledgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).orders(params2).acknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdAcknowledge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdAcknowledgeMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdCancelMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/cancel', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).orders(params2).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdOrdersOrderIdCancelMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdCancelLineItemMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/cancelLineItem', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdCancelLineItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdCancelLineItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .cancelLineItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdCancelLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdCancelLineItemMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdCaptureOrderMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/captureOrder', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdCaptureOrderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['captureOrder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['captureOrder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['captureOrder']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['captureOrder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdCaptureOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).orders(params2).captureOrder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdCaptureOrder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['captureOrder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orders']>['captureOrder']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['captureOrder']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['captureOrder']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdCaptureOrderMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdInStoreRefundLineItemMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/inStoreRefundLineItem', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdInStoreRefundLineItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdInStoreRefundLineItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .inStoreRefundLineItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdInStoreRefundLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdInStoreRefundLineItemMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdRefunditemMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/refunditem', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdRefunditemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdRefunditemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).orders(params2).refunditem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdRefunditem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdRefunditemMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdRefundorderMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/refundorder', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdRefundorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refundorder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refundorder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['refundorder']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['refundorder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdRefundorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).orders(params2).refundorder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdRefundorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refundorder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refundorder']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['refundorder']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['refundorder']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdRefundorderMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdRejectReturnLineItemMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/rejectReturnLineItem', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdRejectReturnLineItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdRejectReturnLineItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .rejectReturnLineItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdRejectReturnLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdRejectReturnLineItemMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdReturnRefundLineItemMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/returnRefundLineItem', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdReturnRefundLineItemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdReturnRefundLineItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .returnRefundLineItem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdReturnRefundLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdReturnRefundLineItemMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdSetLineItemMetadataMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/setLineItemMetadata', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdSetLineItemMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdSetLineItemMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .setLineItemMetadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdSetLineItemMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdSetLineItemMetadataMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdShipLineItemsMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/shipLineItems', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdShipLineItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdShipLineItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).orders(params2).shipLineItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdShipLineItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdShipLineItemsMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdTestreturnMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/testreturn', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdTestreturnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdTestreturnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).orders(params2).testreturn.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdTestreturn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdTestreturnMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsMutationKey() {
  return [
    '{merchantId}',
    '/{merchantId}/orders/{orderId}/updateLineItemShippingDetails',
    'POST',
  ] as const
}

export function getPostMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .updateLineItemShippingDetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdUpdateLineItemShippingDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client>['orders']
              >['updateLineItemShippingDetails']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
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
    getPostMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdUpdateMerchantOrderIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/updateMerchantOrderId', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdUpdateMerchantOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdUpdateMerchantOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .updateMerchantOrderId.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdUpdateMerchantOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdUpdateMerchantOrderIdMutationOptions<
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

export function getPostMerchantIdOrdersOrderIdUpdateShipmentMutationKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/updateShipment', 'POST'] as const
}

export function getPostMerchantIdOrdersOrderIdUpdateShipmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdersOrderIdUpdateShipmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .orders(params2)
        .updateShipment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdersOrderIdUpdateShipment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']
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
  const mutationDefaults = getPostMerchantIdOrdersOrderIdUpdateShipmentMutationOptions<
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

export function getMerchantIdOrdersbymerchantidMerchantOrderIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/ordersbymerchantid/{merchantOrderId}',
    params,
    params2,
  ] as const
}

export function getMerchantIdOrdersbymerchantidMerchantOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdOrdersbymerchantidMerchantOrderIdQueryKey>
  >({
    queryKey: getMerchantIdOrdersbymerchantidMerchantOrderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .ordersbymerchantid(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdOrdersbymerchantidMerchantOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrdersbymerchantidMerchantOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdOrdersbymerchantidMerchantOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdOrdersbymerchantidMerchantOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdOrdersbymerchantidMerchantOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdOrdersbymerchantidMerchantOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdOrdertrackingsignalsMutationKey() {
  return ['{merchantId}', '/{merchantId}/ordertrackingsignals', 'POST'] as const
}

export function getPostMerchantIdOrdertrackingsignalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ordertrackingsignals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['ordertrackingsignals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['ordertrackingsignals']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['ordertrackingsignals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdOrdertrackingsignalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).ordertrackingsignals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdOrdertrackingsignals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ordertrackingsignals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['ordertrackingsignals']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['ordertrackingsignals']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['ordertrackingsignals']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdOrdertrackingsignalsMutationOptions<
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

export function getPostMerchantIdPosTargetMerchantIdInventoryMutationKey() {
  return ['{merchantId}', '/{merchantId}/pos/{targetMerchantId}/inventory', 'POST'] as const
}

export function getPostMerchantIdPosTargetMerchantIdInventoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>['pos']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdPosTargetMerchantIdInventoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).pos(params2).inventory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdPosTargetMerchantIdInventory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdPosTargetMerchantIdInventoryMutationOptions<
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

export function getPostMerchantIdPosTargetMerchantIdSaleMutationKey() {
  return ['{merchantId}', '/{merchantId}/pos/{targetMerchantId}/sale', 'POST'] as const
}

export function getPostMerchantIdPosTargetMerchantIdSaleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>['pos']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdPosTargetMerchantIdSaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).pos(params2).sale.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdPosTargetMerchantIdSale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdPosTargetMerchantIdSaleMutationOptions<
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

export function getMerchantIdPosTargetMerchantIdStoreQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
) {
  return ['{merchantId}', '/{merchantId}/pos/{targetMerchantId}/store', params, params2] as const
}

export function getMerchantIdPosTargetMerchantIdStoreQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdPosTargetMerchantIdStoreQueryKey>
  >({
    queryKey: getMerchantIdPosTargetMerchantIdStoreQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .pos(params2)
        .store.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdPosTargetMerchantIdStore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdPosTargetMerchantIdStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdPosTargetMerchantIdStoreQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdPosTargetMerchantIdStore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdPosTargetMerchantIdStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdPosTargetMerchantIdStoreQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdPosTargetMerchantIdStoreMutationKey() {
  return ['{merchantId}', '/{merchantId}/pos/{targetMerchantId}/store', 'POST'] as const
}

export function getPostMerchantIdPosTargetMerchantIdStoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>['pos']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdPosTargetMerchantIdStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).pos(params2).store.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdPosTargetMerchantIdStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdPosTargetMerchantIdStoreMutationOptions<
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

export function getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/pos/{targetMerchantId}/store/{storeCode}',
    params,
    params2,
    params3,
  ] as const
}

export function getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryKey>
  >({
    queryKey: getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .pos(params2)
        .store(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdPosTargetMerchantIdStoreStoreCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdPosTargetMerchantIdStoreStoreCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantIdPosTargetMerchantIdStoreStoreCodeMutationKey() {
  return [
    '{merchantId}',
    '/{merchantId}/pos/{targetMerchantId}/store/{storeCode}',
    'DELETE',
  ] as const
}

export function getDeleteMerchantIdPosTargetMerchantIdStoreStoreCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdPosTargetMerchantIdStoreStoreCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).pos(params2).store(params3).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdPosTargetMerchantIdStoreStoreCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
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
  const mutationDefaults = getDeleteMerchantIdPosTargetMerchantIdStoreStoreCodeMutationOptions<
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

export function getPostMerchantIdProductdeliverytimeMutationKey() {
  return ['{merchantId}', '/{merchantId}/productdeliverytime', 'POST'] as const
}

export function getPostMerchantIdProductdeliverytimeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['productdeliverytime']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['productdeliverytime']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['productdeliverytime']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['productdeliverytime']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdProductdeliverytimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).productdeliverytime.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdProductdeliverytime<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['productdeliverytime']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['productdeliverytime']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['productdeliverytime']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['productdeliverytime']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdProductdeliverytimeMutationOptions<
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

export function getMerchantIdProductdeliverytimeProductIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productdeliverytime']>[0],
) {
  return ['{merchantId}', '/{merchantId}/productdeliverytime/{productId}', params, params2] as const
}

export function getMerchantIdProductdeliverytimeProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productdeliverytime']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdProductdeliverytimeProductIdQueryKey>
  >({
    queryKey: getMerchantIdProductdeliverytimeProductIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .productdeliverytime(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdProductdeliverytimeProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productdeliverytime']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductdeliverytimeProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdProductdeliverytimeProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdProductdeliverytimeProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productdeliverytime']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductdeliverytimeProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdProductdeliverytimeProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantIdProductdeliverytimeProductIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/productdeliverytime/{productId}', 'DELETE'] as const
}

export function getDeleteMerchantIdProductdeliverytimeProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productdeliverytime']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['productdeliverytime']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['productdeliverytime']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdProductdeliverytimeProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .productdeliverytime(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdProductdeliverytimeProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productdeliverytime']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['productdeliverytime']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['productdeliverytime']>['delete']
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
  const mutationDefaults = getDeleteMerchantIdProductdeliverytimeProductIdMutationOptions<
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

export function getMerchantIdProductsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/products', params, keyArgs] as const
}

export function getMerchantIdProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['products']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdProductsQueryKey>
  >({
    queryKey: getMerchantIdProductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMerchantIdProductsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMerchantIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMerchantIdProductsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMerchantIdProductsMutationKey() {
  return ['{merchantId}', '/{merchantId}/products', 'POST'] as const
}

export function getPostMerchantIdProductsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['products']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['products']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['products']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['products']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['products']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdProductsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMerchantIdProductsProductIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
) {
  return ['{merchantId}', '/{merchantId}/products/{productId}', params, params2] as const
}

export function getMerchantIdProductsProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdProductsProductIdQueryKey>
  >({
    queryKey: getMerchantIdProductsProductIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .products(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdProductsProductIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdProductsProductIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantIdProductsProductIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/products/{productId}', 'DELETE'] as const
}

export function getDeleteMerchantIdProductsProductIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['products']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdProductsProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).products(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['products']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMerchantIdProductsProductIdMutationOptions<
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

export function getPatchMerchantIdProductsProductIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/products/{productId}', 'PATCH'] as const
}

export function getPatchMerchantIdProductsProductIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['products']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantIdProductsProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).products(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantIdProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['products']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMerchantIdProductsProductIdMutationOptions<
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

export function getPostMerchantIdProductsProductIdLocalinventoryMutationKey() {
  return ['{merchantId}', '/{merchantId}/products/{productId}/localinventory', 'POST'] as const
}

export function getPostMerchantIdProductsProductIdLocalinventoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['products']>['localinventory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['products']>['localinventory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['products']>['localinventory']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['products']>['localinventory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdProductsProductIdLocalinventoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .products(params2)
        .localinventory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdProductsProductIdLocalinventory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['products']>['localinventory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['products']>['localinventory']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['products']>['localinventory']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['products']>['localinventory']['post']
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
  const mutationDefaults = getPostMerchantIdProductsProductIdLocalinventoryMutationOptions<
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

export function getPostMerchantIdProductsProductIdRegionalinventoryMutationKey() {
  return ['{merchantId}', '/{merchantId}/products/{productId}/regionalinventory', 'POST'] as const
}

export function getPostMerchantIdProductsProductIdRegionalinventoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['products']>['regionalinventory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['products']>['regionalinventory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['products']>['regionalinventory']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['products']>['regionalinventory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdProductsProductIdRegionalinventoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .products(params2)
        .regionalinventory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdProductsProductIdRegionalinventory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['products']>['regionalinventory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['products']>['regionalinventory']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['products']>['regionalinventory']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['products']>['regionalinventory']['post']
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
  const mutationDefaults = getPostMerchantIdProductsProductIdRegionalinventoryMutationOptions<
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

export function getMerchantIdProductstatusesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['productstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/productstatuses', params, keyArgs] as const
}

export function getMerchantIdProductstatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['productstatuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdProductstatusesQueryKey>
  >({
    queryKey: getMerchantIdProductstatusesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).productstatuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdProductstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductstatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['productstatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdProductstatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdProductstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductstatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['productstatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdProductstatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdProductstatusesProductIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/productstatuses/{productId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantIdProductstatusesProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdProductstatusesProductIdQueryKey>
  >({
    queryKey: getMerchantIdProductstatusesProductIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .productstatuses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdProductstatusesProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductstatusesProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdProductstatusesProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdProductstatusesProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductstatusesProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdProductstatusesProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdProductstatusesProductIdRepricingreportsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/productstatuses/{productId}/repricingreports',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantIdProductstatusesProductIdRepricingreportsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdProductstatusesProductIdRepricingreportsQueryKey>
  >({
    queryKey: getMerchantIdProductstatusesProductIdRepricingreportsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .productstatuses(params2)
        .repricingreports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdProductstatusesProductIdRepricingreports<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductstatusesProductIdRepricingreportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdProductstatusesProductIdRepricingreportsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdProductstatusesProductIdRepricingreports<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdProductstatusesProductIdRepricingreportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdProductstatusesProductIdRepricingreportsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdPromotionsMutationKey() {
  return ['{merchantId}', '/{merchantId}/promotions', 'POST'] as const
}

export function getPostMerchantIdPromotionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['promotions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['promotions']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['promotions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).promotions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['promotions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['promotions']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['promotions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdPromotionsMutationOptions<TError, TOnMutateResult>(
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

export function getMerchantIdPromotionsIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['promotions']>[0],
) {
  return ['{merchantId}', '/{merchantId}/promotions/{id}', params, params2] as const
}

export function getMerchantIdPromotionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['promotions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['promotions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdPromotionsIdQueryKey>
  >({
    queryKey: getMerchantIdPromotionsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .promotions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdPromotionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['promotions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdPromotionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['promotions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdPromotionsIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdPromotionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['promotions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdPromotionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['promotions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdPromotionsIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdPubsubnotificationsettingsQueryKey(
  params: Parameters<typeof client>[0],
) {
  return ['{merchantId}', '/{merchantId}/pubsubnotificationsettings', params] as const
}

export function getMerchantIdPubsubnotificationsettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['pubsubnotificationsettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdPubsubnotificationsettingsQueryKey>
  >({
    queryKey: getMerchantIdPubsubnotificationsettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).pubsubnotificationsettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdPubsubnotificationsettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdPubsubnotificationsettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['pubsubnotificationsettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdPubsubnotificationsettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdPubsubnotificationsettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdPubsubnotificationsettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['pubsubnotificationsettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdPubsubnotificationsettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMerchantIdPubsubnotificationsettingsMutationKey() {
  return ['{merchantId}', '/{merchantId}/pubsubnotificationsettings', 'PUT'] as const
}

export function getPutMerchantIdPubsubnotificationsettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['pubsubnotificationsettings']['put']>[0]
      options?: Parameters<ReturnType<typeof client>['pubsubnotificationsettings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMerchantIdPubsubnotificationsettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).pubsubnotificationsettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMerchantIdPubsubnotificationsettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['pubsubnotificationsettings']['put']>[0]
          options?: Parameters<ReturnType<typeof client>['pubsubnotificationsettings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMerchantIdPubsubnotificationsettingsMutationOptions<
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

export function getMerchantIdQuotasQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['quotas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/quotas', params, keyArgs] as const
}

export function getMerchantIdQuotasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['quotas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdQuotasQueryKey>
  >({
    queryKey: getMerchantIdQuotasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).quotas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdQuotas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdQuotasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['quotas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMerchantIdQuotasQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMerchantIdQuotas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdQuotasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['quotas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMerchantIdQuotasQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMerchantIdRecommendationsGenerateQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['recommendations']['generate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/recommendations/generate', params, keyArgs] as const
}

export function getMerchantIdRecommendationsGenerateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['recommendations']['generate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdRecommendationsGenerateQueryKey>
  >({
    queryKey: getMerchantIdRecommendationsGenerateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).recommendations.generate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdRecommendationsGenerate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRecommendationsGenerateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['recommendations']['generate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdRecommendationsGenerateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdRecommendationsGenerate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRecommendationsGenerateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['recommendations']['generate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdRecommendationsGenerateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdRecommendationsReportInteractionMutationKey() {
  return ['{merchantId}', '/{merchantId}/recommendations/reportInteraction', 'POST'] as const
}

export function getPostMerchantIdRecommendationsReportInteractionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['recommendations']['reportInteraction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client>['recommendations']['reportInteraction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['recommendations']['reportInteraction']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client>['recommendations']['reportInteraction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdRecommendationsReportInteractionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).recommendations.reportInteraction.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdRecommendationsReportInteraction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['recommendations']['reportInteraction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client>['recommendations']['reportInteraction']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client>['recommendations']['reportInteraction']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client>['recommendations']['reportInteraction']['post']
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
  const mutationDefaults = getPostMerchantIdRecommendationsReportInteractionMutationOptions<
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

export function getMerchantIdRegionsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/regions', params, keyArgs] as const
}

export function getMerchantIdRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['regions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdRegionsQueryKey>
  >({
    queryKey: getMerchantIdRegionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdRegions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMerchantIdRegionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMerchantIdRegions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMerchantIdRegionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMerchantIdRegionsMutationKey() {
  return ['{merchantId}', '/{merchantId}/regions', 'POST'] as const
}

export function getPostMerchantIdRegionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['regions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['regions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['regions']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['regions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).regions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdRegions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['regions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['regions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['regions']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['regions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdRegionsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMerchantIdRegionsRegionIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['regions']>[0],
) {
  return ['{merchantId}', '/{merchantId}/regions/{regionId}', params, params2] as const
}

export function getMerchantIdRegionsRegionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['regions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdRegionsRegionIdQueryKey>
  >({
    queryKey: getMerchantIdRegionsRegionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .regions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdRegionsRegionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['regions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRegionsRegionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdRegionsRegionIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdRegionsRegionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['regions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRegionsRegionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdRegionsRegionIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantIdRegionsRegionIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/regions/{regionId}', 'DELETE'] as const
}

export function getDeleteMerchantIdRegionsRegionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['regions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdRegionsRegionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).regions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdRegionsRegionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['regions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMerchantIdRegionsRegionIdMutationOptions<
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

export function getPatchMerchantIdRegionsRegionIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/regions/{regionId}', 'PATCH'] as const
}

export function getPatchMerchantIdRegionsRegionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['regions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['regions']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantIdRegionsRegionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).regions(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantIdRegionsRegionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['regions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['regions']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMerchantIdRegionsRegionIdMutationOptions<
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

export function getPostMerchantIdReportsSearchMutationKey() {
  return ['{merchantId}', '/{merchantId}/reports/search', 'POST'] as const
}

export function getPostMerchantIdReportsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['reports']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['reports']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['reports']['search']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['reports']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdReportsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).reports.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdReportsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['reports']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['reports']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['reports']['search']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['reports']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdReportsSearchMutationOptions<TError, TOnMutateResult>(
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

export function getMerchantIdRepricingrulesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['repricingrules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/repricingrules', params, keyArgs] as const
}

export function getMerchantIdRepricingrulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['repricingrules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdRepricingrulesQueryKey>
  >({
    queryKey: getMerchantIdRepricingrulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).repricingrules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdRepricingrules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRepricingrulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['repricingrules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdRepricingrulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdRepricingrules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRepricingrulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['repricingrules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdRepricingrulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdRepricingrulesMutationKey() {
  return ['{merchantId}', '/{merchantId}/repricingrules', 'POST'] as const
}

export function getPostMerchantIdRepricingrulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['repricingrules']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['repricingrules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdRepricingrulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).repricingrules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdRepricingrules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['repricingrules']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['repricingrules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdRepricingrulesMutationOptions<TError, TOnMutateResult>(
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

export function getMerchantIdRepricingrulesRuleIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
) {
  return ['{merchantId}', '/{merchantId}/repricingrules/{ruleId}', params, params2] as const
}

export function getMerchantIdRepricingrulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdRepricingrulesRuleIdQueryKey>
  >({
    queryKey: getMerchantIdRepricingrulesRuleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .repricingrules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdRepricingrulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRepricingrulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdRepricingrulesRuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdRepricingrulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRepricingrulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdRepricingrulesRuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantIdRepricingrulesRuleIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/repricingrules/{ruleId}', 'DELETE'] as const
}

export function getDeleteMerchantIdRepricingrulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdRepricingrulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).repricingrules(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdRepricingrulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMerchantIdRepricingrulesRuleIdMutationOptions<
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

export function getPatchMerchantIdRepricingrulesRuleIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/repricingrules/{ruleId}', 'PATCH'] as const
}

export function getPatchMerchantIdRepricingrulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantIdRepricingrulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).repricingrules(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantIdRepricingrulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMerchantIdRepricingrulesRuleIdMutationOptions<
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

export function getMerchantIdRepricingrulesRuleIdRepricingreportsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/repricingrules/{ruleId}/repricingreports',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantIdRepricingrulesRuleIdRepricingreportsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdRepricingrulesRuleIdRepricingreportsQueryKey>
  >({
    queryKey: getMerchantIdRepricingrulesRuleIdRepricingreportsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .repricingrules(params2)
        .repricingreports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdRepricingrulesRuleIdRepricingreports<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRepricingrulesRuleIdRepricingreportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdRepricingrulesRuleIdRepricingreportsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdRepricingrulesRuleIdRepricingreports<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdRepricingrulesRuleIdRepricingreportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdRepricingrulesRuleIdRepricingreportsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdReturnaddressQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['returnaddress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/returnaddress', params, keyArgs] as const
}

export function getMerchantIdReturnaddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['returnaddress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdReturnaddressQueryKey>
  >({
    queryKey: getMerchantIdReturnaddressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).returnaddress.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdReturnaddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnaddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['returnaddress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdReturnaddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdReturnaddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnaddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['returnaddress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdReturnaddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdReturnaddressMutationKey() {
  return ['{merchantId}', '/{merchantId}/returnaddress', 'POST'] as const
}

export function getPostMerchantIdReturnaddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['returnaddress']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['returnaddress']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdReturnaddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).returnaddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdReturnaddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['returnaddress']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['returnaddress']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdReturnaddressMutationOptions<TError, TOnMutateResult>(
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

export function getMerchantIdReturnaddressReturnAddressIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnaddress']>[0],
) {
  return ['{merchantId}', '/{merchantId}/returnaddress/{returnAddressId}', params, params2] as const
}

export function getMerchantIdReturnaddressReturnAddressIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnaddress']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdReturnaddressReturnAddressIdQueryKey>
  >({
    queryKey: getMerchantIdReturnaddressReturnAddressIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .returnaddress(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdReturnaddressReturnAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnaddress']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnaddressReturnAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdReturnaddressReturnAddressIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdReturnaddressReturnAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnaddress']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnaddressReturnAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdReturnaddressReturnAddressIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantIdReturnaddressReturnAddressIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/returnaddress/{returnAddressId}', 'DELETE'] as const
}

export function getDeleteMerchantIdReturnaddressReturnAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnaddress']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdReturnaddressReturnAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).returnaddress(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdReturnaddressReturnAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnaddress']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMerchantIdReturnaddressReturnAddressIdMutationOptions<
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

export function getMerchantIdReturnpolicyQueryKey(params: Parameters<typeof client>[0]) {
  return ['{merchantId}', '/{merchantId}/returnpolicy', params] as const
}

export function getMerchantIdReturnpolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['returnpolicy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdReturnpolicyQueryKey>
  >({
    queryKey: getMerchantIdReturnpolicyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).returnpolicy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdReturnpolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnpolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['returnpolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdReturnpolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdReturnpolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnpolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['returnpolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdReturnpolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdReturnpolicyMutationKey() {
  return ['{merchantId}', '/{merchantId}/returnpolicy', 'POST'] as const
}

export function getPostMerchantIdReturnpolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['returnpolicy']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['returnpolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdReturnpolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).returnpolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdReturnpolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['returnpolicy']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['returnpolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdReturnpolicyMutationOptions<TError, TOnMutateResult>(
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

export function getMerchantIdReturnpolicyReturnPolicyIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicy']>[0],
) {
  return ['{merchantId}', '/{merchantId}/returnpolicy/{returnPolicyId}', params, params2] as const
}

export function getMerchantIdReturnpolicyReturnPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicy']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdReturnpolicyReturnPolicyIdQueryKey>
  >({
    queryKey: getMerchantIdReturnpolicyReturnPolicyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .returnpolicy(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdReturnpolicyReturnPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicy']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnpolicyReturnPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdReturnpolicyReturnPolicyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdReturnpolicyReturnPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicy']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnpolicyReturnPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdReturnpolicyReturnPolicyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantIdReturnpolicyReturnPolicyIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/returnpolicy/{returnPolicyId}', 'DELETE'] as const
}

export function getDeleteMerchantIdReturnpolicyReturnPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicy']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicy']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicy']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdReturnpolicyReturnPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).returnpolicy(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdReturnpolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicy']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicy']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicy']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMerchantIdReturnpolicyReturnPolicyIdMutationOptions<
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

export function getMerchantIdReturnpolicyonlineQueryKey(params: Parameters<typeof client>[0]) {
  return ['{merchantId}', '/{merchantId}/returnpolicyonline', params] as const
}

export function getMerchantIdReturnpolicyonlineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['returnpolicyonline']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdReturnpolicyonlineQueryKey>
  >({
    queryKey: getMerchantIdReturnpolicyonlineQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).returnpolicyonline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdReturnpolicyonline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnpolicyonlineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['returnpolicyonline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdReturnpolicyonlineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdReturnpolicyonline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnpolicyonlineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['returnpolicyonline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdReturnpolicyonlineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdReturnpolicyonlineMutationKey() {
  return ['{merchantId}', '/{merchantId}/returnpolicyonline', 'POST'] as const
}

export function getPostMerchantIdReturnpolicyonlineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['returnpolicyonline']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['returnpolicyonline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdReturnpolicyonlineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).returnpolicyonline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdReturnpolicyonline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['returnpolicyonline']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['returnpolicyonline']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdReturnpolicyonlineMutationOptions<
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

export function getMerchantIdReturnpolicyonlineReturnPolicyIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/returnpolicyonline/{returnPolicyId}',
    params,
    params2,
  ] as const
}

export function getMerchantIdReturnpolicyonlineReturnPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdReturnpolicyonlineReturnPolicyIdQueryKey>
  >({
    queryKey: getMerchantIdReturnpolicyonlineReturnPolicyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .returnpolicyonline(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdReturnpolicyonlineReturnPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnpolicyonlineReturnPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdReturnpolicyonlineReturnPolicyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdReturnpolicyonlineReturnPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdReturnpolicyonlineReturnPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdReturnpolicyonlineReturnPolicyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantIdReturnpolicyonlineReturnPolicyIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/returnpolicyonline/{returnPolicyId}', 'DELETE'] as const
}

export function getDeleteMerchantIdReturnpolicyonlineReturnPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantIdReturnpolicyonlineReturnPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).returnpolicyonline(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantIdReturnpolicyonlineReturnPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['returnpolicyonline']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['returnpolicyonline']>['delete']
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
  const mutationDefaults = getDeleteMerchantIdReturnpolicyonlineReturnPolicyIdMutationOptions<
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

export function getPatchMerchantIdReturnpolicyonlineReturnPolicyIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/returnpolicyonline/{returnPolicyId}', 'PATCH'] as const
}

export function getPatchMerchantIdReturnpolicyonlineReturnPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantIdReturnpolicyonlineReturnPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).returnpolicyonline(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantIdReturnpolicyonlineReturnPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']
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
  const mutationDefaults = getPatchMerchantIdReturnpolicyonlineReturnPolicyIdMutationOptions<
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

export function getMerchantIdSettlementreportsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['settlementreports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/settlementreports', params, keyArgs] as const
}

export function getMerchantIdSettlementreportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['settlementreports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdSettlementreportsQueryKey>
  >({
    queryKey: getMerchantIdSettlementreportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).settlementreports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdSettlementreports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSettlementreportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['settlementreports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdSettlementreportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdSettlementreports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSettlementreportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['settlementreports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdSettlementreportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdSettlementreportsSettlementIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['settlementreports']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/settlementreports/{settlementId}',
    params,
    params2,
  ] as const
}

export function getMerchantIdSettlementreportsSettlementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['settlementreports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdSettlementreportsSettlementIdQueryKey>
  >({
    queryKey: getMerchantIdSettlementreportsSettlementIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .settlementreports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdSettlementreportsSettlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['settlementreports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSettlementreportsSettlementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdSettlementreportsSettlementIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdSettlementreportsSettlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['settlementreports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSettlementreportsSettlementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdSettlementreportsSettlementIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdSettlementreportsSettlementIdTransactionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['settlementreports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/settlementreports/{settlementId}/transactions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantIdSettlementreportsSettlementIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['settlementreports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdSettlementreportsSettlementIdTransactionsQueryKey>
  >({
    queryKey: getMerchantIdSettlementreportsSettlementIdTransactionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .settlementreports(params2)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdSettlementreportsSettlementIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['settlementreports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSettlementreportsSettlementIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdSettlementreportsSettlementIdTransactionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdSettlementreportsSettlementIdTransactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['settlementreports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSettlementreportsSettlementIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdSettlementreportsSettlementIdTransactionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdShippingsettingsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['shippingsettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/shippingsettings', params, keyArgs] as const
}

export function getMerchantIdShippingsettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['shippingsettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdShippingsettingsQueryKey>
  >({
    queryKey: getMerchantIdShippingsettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).shippingsettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdShippingsettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdShippingsettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['shippingsettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdShippingsettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdShippingsettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdShippingsettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['shippingsettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdShippingsettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdShippingsettingsAccountIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['shippingsettings']>[0],
) {
  return ['{merchantId}', '/{merchantId}/shippingsettings/{accountId}', params, params2] as const
}

export function getMerchantIdShippingsettingsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['shippingsettings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdShippingsettingsAccountIdQueryKey>
  >({
    queryKey: getMerchantIdShippingsettingsAccountIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .shippingsettings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdShippingsettingsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['shippingsettings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdShippingsettingsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdShippingsettingsAccountIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdShippingsettingsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['shippingsettings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdShippingsettingsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdShippingsettingsAccountIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMerchantIdShippingsettingsAccountIdMutationKey() {
  return ['{merchantId}', '/{merchantId}/shippingsettings/{accountId}', 'PUT'] as const
}

export function getPutMerchantIdShippingsettingsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['shippingsettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMerchantIdShippingsettingsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).shippingsettings(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMerchantIdShippingsettingsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['shippingsettings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMerchantIdShippingsettingsAccountIdMutationOptions<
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

export function getMerchantIdShoppingadsprogramQueryKey(params: Parameters<typeof client>[0]) {
  return ['{merchantId}', '/{merchantId}/shoppingadsprogram', params] as const
}

export function getMerchantIdShoppingadsprogramQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['shoppingadsprogram']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdShoppingadsprogramQueryKey>
  >({
    queryKey: getMerchantIdShoppingadsprogramQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).shoppingadsprogram.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdShoppingadsprogram<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdShoppingadsprogramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['shoppingadsprogram']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdShoppingadsprogramQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdShoppingadsprogram<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdShoppingadsprogramQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['shoppingadsprogram']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdShoppingadsprogramQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdShoppingadsprogramRequestreviewMutationKey() {
  return ['{merchantId}', '/{merchantId}/shoppingadsprogram/requestreview', 'POST'] as const
}

export function getPostMerchantIdShoppingadsprogramRequestreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['shoppingadsprogram']['requestreview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['requestreview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['shoppingadsprogram']['requestreview']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client>['shoppingadsprogram']['requestreview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdShoppingadsprogramRequestreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).shoppingadsprogram.requestreview.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdShoppingadsprogramRequestreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['shoppingadsprogram']['requestreview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client>['shoppingadsprogram']['requestreview']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client>['shoppingadsprogram']['requestreview']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client>['shoppingadsprogram']['requestreview']['post']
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
  const mutationDefaults = getPostMerchantIdShoppingadsprogramRequestreviewMutationOptions<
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

export function getMerchantIdSupportedCarriersQueryKey(params: Parameters<typeof client>[0]) {
  return ['{merchantId}', '/{merchantId}/supportedCarriers', params] as const
}

export function getMerchantIdSupportedCarriersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['supportedCarriers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdSupportedCarriersQueryKey>
  >({
    queryKey: getMerchantIdSupportedCarriersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).supportedCarriers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdSupportedCarriers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSupportedCarriersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['supportedCarriers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdSupportedCarriersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdSupportedCarriers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSupportedCarriersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['supportedCarriers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdSupportedCarriersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdSupportedHolidaysQueryKey(params: Parameters<typeof client>[0]) {
  return ['{merchantId}', '/{merchantId}/supportedHolidays', params] as const
}

export function getMerchantIdSupportedHolidaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['supportedHolidays']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdSupportedHolidaysQueryKey>
  >({
    queryKey: getMerchantIdSupportedHolidaysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).supportedHolidays.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdSupportedHolidays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSupportedHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['supportedHolidays']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdSupportedHolidaysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdSupportedHolidays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSupportedHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['supportedHolidays']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdSupportedHolidaysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantIdSupportedPickupServicesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{merchantId}', '/{merchantId}/supportedPickupServices', params] as const
}

export function getMerchantIdSupportedPickupServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['supportedPickupServices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdSupportedPickupServicesQueryKey>
  >({
    queryKey: getMerchantIdSupportedPickupServicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).supportedPickupServices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdSupportedPickupServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSupportedPickupServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['supportedPickupServices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdSupportedPickupServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdSupportedPickupServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdSupportedPickupServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['supportedPickupServices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdSupportedPickupServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantIdTestordersMutationKey() {
  return ['{merchantId}', '/{merchantId}/testorders', 'POST'] as const
}

export function getPostMerchantIdTestordersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testorders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['testorders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['testorders']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['testorders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdTestordersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).testorders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdTestorders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testorders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['testorders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['testorders']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['testorders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantIdTestordersMutationOptions<TError, TOnMutateResult>(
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

export function getPostMerchantIdTestordersOrderIdAdvanceMutationKey() {
  return ['{merchantId}', '/{merchantId}/testorders/{orderId}/advance', 'POST'] as const
}

export function getPostMerchantIdTestordersOrderIdAdvanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testorders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdTestordersOrderIdAdvanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).testorders(params2).advance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdTestordersOrderIdAdvance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testorders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']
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
  const mutationDefaults = getPostMerchantIdTestordersOrderIdAdvanceMutationOptions<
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

export function getPostMerchantIdTestordersOrderIdCancelByCustomerMutationKey() {
  return ['{merchantId}', '/{merchantId}/testorders/{orderId}/cancelByCustomer', 'POST'] as const
}

export function getPostMerchantIdTestordersOrderIdCancelByCustomerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testorders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantIdTestordersOrderIdCancelByCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .testorders(params2)
        .cancelByCustomer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantIdTestordersOrderIdCancelByCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testorders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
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
  const mutationDefaults = getPostMerchantIdTestordersOrderIdCancelByCustomerMutationOptions<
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

export function getMerchantIdTestordertemplatesTemplateNameQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testordertemplates']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/testordertemplates/{templateName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantIdTestordertemplatesTemplateNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testordertemplates']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantIdTestordertemplatesTemplateNameQueryKey>
  >({
    queryKey: getMerchantIdTestordertemplatesTemplateNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .testordertemplates(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantIdTestordertemplatesTemplateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testordertemplates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdTestordertemplatesTemplateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantIdTestordertemplatesTemplateNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantIdTestordertemplatesTemplateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testordertemplates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantIdTestordertemplatesTemplateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantIdTestordertemplatesTemplateNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
