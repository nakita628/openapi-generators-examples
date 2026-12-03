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

export function getAccountsAuthinfoQueryOptions(
  options?: Parameters<typeof client.accounts.authinfo.get>[0],
) {
  return {
    queryKey: getAccountsAuthinfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounts.authinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounts.authinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.accounts.authinfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAuthinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.authinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsAuthinfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounts.authinfo.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.batch.post>[0]
            options?: Parameters<typeof client.accounts.batch.post>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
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
      const { data, error } = await client.accounts(toValue(params)).credentials.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/labels', toValue(params), keyArgs] as const
}

export function getAccountsAccountIdLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdLabelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdLabelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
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
      const { data, error } = await client.accounts(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['labels']>[0]>,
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
      const { data, error } = await client
        .accounts(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['labels']>[0]>,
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
      const { data, error } = await client
        .accounts(toValue(params))
        .labels(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
) {
  return ['accounts', '/accounts/{accountId}/returncarrier', toValue(params)] as const
}

export function getAccountsAccountIdReturncarrierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.accounts>['returncarrier']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdReturncarrierQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .returncarrier.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdReturncarrierQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdReturncarrierQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .returncarrier.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>) {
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
      const { data, error } = await client
        .accounts(toValue(params))
        .returncarrier.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['returncarrier']>[0]>,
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
        .accounts(toValue(params))
        .returncarrier(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['returncarrier']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['returncarrier']>[0]>,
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
        .accounts(toValue(params))
        .returncarrier(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.accounts>['returncarrier']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounttax.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accounttax.batch.post>[0]
            options?: Parameters<typeof client.accounttax.batch.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.datafeeds.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.datafeeds.batch.post>[0]
            options?: Parameters<typeof client.datafeeds.batch.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.liasettings.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.liasettings.batch.post>[0]
            options?: Parameters<typeof client.liasettings.batch.post>[1]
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

export function getLiasettingsPosdataprovidersQueryOptions(
  options?: Parameters<typeof client.liasettings.posdataproviders.get>[0],
) {
  return {
    queryKey: getLiasettingsPosdataprovidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.liasettings.posdataproviders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiasettingsPosdataprovidersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getLiasettingsPosdataprovidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.liasettings.posdataproviders.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pos.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pos.batch.post>[0]
            options?: Parameters<typeof client.pos.batch.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.products.batch.post>[0]
            options?: Parameters<typeof client.products.batch.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['csses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{cssGroupId}', '/{cssGroupId}/csses', toValue(params), keyArgs] as const
}

export function getCssGroupIdCssesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['csses']['get']>[0],
) {
  return {
    queryKey: computed(() => getCssGroupIdCssesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).csses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCssGroupIdCsses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCssGroupIdCssesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['csses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCssGroupIdCssesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).csses.get({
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

export function getCssGroupIdCssesCssDomainIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['csses']>[0]>,
) {
  return [
    '{cssGroupId}',
    '/{cssGroupId}/csses/{cssDomainId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCssGroupIdCssesCssDomainIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['csses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['csses']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCssGroupIdCssesCssDomainIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .csses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['csses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCssGroupIdCssesCssDomainIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCssGroupIdCssesCssDomainIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .csses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['csses']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .csses(toValue(params2))
        .updatelabels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['csses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/accounts', toValue(params), keyArgs] as const
}

export function getMerchantIdAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdAccountsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMerchantIdAccountsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).accounts.get({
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

export function getPostMerchantIdAccountsMutationKey() {
  return ['{merchantId}', '/{merchantId}/accounts', 'POST'] as const
}

export function getPostMerchantIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).accounts.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/accounts/{accountId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantIdAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdAccountsAccountIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .accounts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdAccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdAccountsAccountIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .accounts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .accounts(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .accounts(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .accounts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .accounts(toValue(params2))
        .link.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['accounts']>['link']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/accounts/{accountId}/listlinks',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantIdAccountsAccountIdListlinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdAccountsAccountIdListlinksQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .accounts(toValue(params2))
        .listlinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdAccountsAccountIdListlinksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdAccountsAccountIdListlinksQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .accounts(toValue(params2))
          .listlinks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .accounts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['accounts']
                >['requestphoneverification']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .accounts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .accounts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['accountstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/accountstatuses', toValue(params), keyArgs] as const
}

export function getMerchantIdAccountstatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['accountstatuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdAccountstatusesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).accountstatuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdAccountstatusesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdAccountstatusesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).accountstatuses.get({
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

export function getMerchantIdAccountstatusesAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accountstatuses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/accountstatuses/{accountId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantIdAccountstatusesAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accountstatuses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdAccountstatusesAccountIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .accountstatuses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accountstatuses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdAccountstatusesAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdAccountstatusesAccountIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .accountstatuses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantIdAccounttaxQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['accounttax']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/accounttax', toValue(params), keyArgs] as const
}

export function getMerchantIdAccounttaxQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['accounttax']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdAccounttaxQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).accounttax.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdAccounttaxQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdAccounttaxQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).accounttax.get({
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

export function getMerchantIdAccounttaxAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounttax']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/accounttax/{accountId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdAccounttaxAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounttax']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdAccounttaxAccountIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .accounttax(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounttax']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdAccounttaxAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdAccounttaxAccountIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .accounttax(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounttax']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .accounttax(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['accounttax']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/buyongoogleprograms/{regionCode}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdBuyongoogleprogramsRegionCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdBuyongoogleprogramsRegionCodeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .buyongoogleprograms(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdBuyongoogleprogramsRegionCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdBuyongoogleprogramsRegionCodeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .buyongoogleprograms(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .buyongoogleprograms(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .buyongoogleprograms(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .buyongoogleprograms(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .buyongoogleprograms(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .buyongoogleprograms(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['buyongoogleprograms']
                >['requestreview']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/collections', toValue(params), keyArgs] as const
}

export function getMerchantIdCollectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['collections']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdCollectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdCollectionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdCollectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).collections.get({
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

export function getPostMerchantIdCollectionsMutationKey() {
  return ['{merchantId}', '/{merchantId}/collections', 'POST'] as const
}

export function getPostMerchantIdCollectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).collections.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['collections']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/collections/{collectionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdCollectionsCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['collections']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['collections']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdCollectionsCollectionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .collections(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['collections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdCollectionsCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdCollectionsCollectionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .collections(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['collections']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .collections(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['collectionstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/collectionstatuses', toValue(params), keyArgs] as const
}

export function getMerchantIdCollectionstatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['collectionstatuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdCollectionstatusesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).collectionstatuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdCollectionstatusesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdCollectionstatusesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).collectionstatuses.get({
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

export function getMerchantIdCollectionstatusesCollectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['collectionstatuses']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/collectionstatuses/{collectionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdCollectionstatusesCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['collectionstatuses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdCollectionstatusesCollectionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .collectionstatuses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['collectionstatuses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdCollectionstatusesCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdCollectionstatusesCollectionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .collectionstatuses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantIdConversionsourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['conversionsources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/conversionsources', toValue(params), keyArgs] as const
}

export function getMerchantIdConversionsourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['conversionsources']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdConversionsourcesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).conversionsources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdConversionsourcesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdConversionsourcesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).conversionsources.get({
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

export function getPostMerchantIdConversionsourcesMutationKey() {
  return ['{merchantId}', '/{merchantId}/conversionsources', 'POST'] as const
}

export function getPostMerchantIdConversionsourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).conversionsources.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['conversionsources']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/conversionsources/{conversionSourceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdConversionsourcesConversionSourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['conversionsources']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdConversionsourcesConversionSourceIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .conversionsources(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['conversionsources']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdConversionsourcesConversionSourceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdConversionsourcesConversionSourceIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .conversionsources(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['conversionsources']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .conversionsources(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['conversionsources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['conversionsources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['conversionsources']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['conversionsources']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .conversionsources(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['conversionsources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['patch']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['datafeeds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/datafeeds', toValue(params), keyArgs] as const
}

export function getMerchantIdDatafeedsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['datafeeds']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdDatafeedsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).datafeeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdDatafeedsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdDatafeedsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).datafeeds.get({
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

export function getPostMerchantIdDatafeedsMutationKey() {
  return ['{merchantId}', '/{merchantId}/datafeeds', 'POST'] as const
}

export function getPostMerchantIdDatafeedsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).datafeeds.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeeds']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/datafeeds/{datafeedId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdDatafeedsDatafeedIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeeds']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdDatafeedsDatafeedIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .datafeeds(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeeds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdDatafeedsDatafeedIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdDatafeedsDatafeedIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .datafeeds(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeeds']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .datafeeds(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeeds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeeds']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .datafeeds(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeeds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeeds']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .datafeeds(toValue(params2))
        .fetchNow.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeeds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['datafeedstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/datafeedstatuses', toValue(params), keyArgs] as const
}

export function getMerchantIdDatafeedstatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['datafeedstatuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdDatafeedstatusesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).datafeedstatuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdDatafeedstatusesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdDatafeedstatusesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).datafeedstatuses.get({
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

export function getMerchantIdDatafeedstatusesDatafeedIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeedstatuses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/datafeedstatuses/{datafeedId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantIdDatafeedstatusesDatafeedIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeedstatuses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdDatafeedstatusesDatafeedIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .datafeedstatuses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['datafeedstatuses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdDatafeedstatusesDatafeedIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdDatafeedstatusesDatafeedIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .datafeedstatuses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantIdFreelistingsprogramQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{merchantId}', '/{merchantId}/freelistingsprogram', toValue(params)] as const
}

export function getMerchantIdFreelistingsprogramQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['freelistingsprogram']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdFreelistingsprogramQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).freelistingsprogram.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdFreelistingsprogramQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdFreelistingsprogramQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).freelistingsprogram.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).freelistingsprogram.requestreview.post(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['liasettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/liasettings', toValue(params), keyArgs] as const
}

export function getMerchantIdLiasettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['liasettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdLiasettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).liasettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdLiasettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdLiasettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).liasettings.get({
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

export function getMerchantIdLiasettingsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/liasettings/{accountId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdLiasettingsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdLiasettingsAccountIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .liasettings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdLiasettingsAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdLiasettingsAccountIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .liasettings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .liasettings(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/liasettings/{accountId}/accessiblegmbaccounts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .liasettings(toValue(params2))
        .accessiblegmbaccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .liasettings(toValue(params2))
          .accessiblegmbaccounts.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .liasettings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
    >[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .liasettings(toValue(params2))
        .requestinventoryverification(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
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
                    ReturnType<typeof client>['liasettings']
                  >['requestinventoryverification']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .liasettings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .liasettings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['liasettings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderinvoices']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orderinvoices(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderinvoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['orderinvoices']
                >['createChargeInvoice']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderinvoices']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orderinvoices(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderinvoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['orderinvoices']
                >['createRefundInvoice']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['orderreports']['disbursements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/orderreports/disbursements',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMerchantIdOrderreportsDisbursementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['orderreports']['disbursements']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdOrderreportsDisbursementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).orderreports.disbursements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdOrderreportsDisbursementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdOrderreportsDisbursementsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).orderreports.disbursements.get({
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

export function getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['orderreports']['disbursements']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/orderreports/disbursements/{disbursementId}/transactions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['orderreports']['disbursements']>['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .orderreports.disbursements(toValue(params2))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .orderreports.disbursements(toValue(params2))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantIdOrderreturnsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['orderreturns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/orderreturns', toValue(params), keyArgs] as const
}

export function getMerchantIdOrderreturnsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['orderreturns']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdOrderreturnsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).orderreturns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdOrderreturnsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdOrderreturnsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).orderreturns.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).orderreturns.createOrderReturn.post(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderreturns']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/orderreturns/{returnId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdOrderreturnsReturnIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderreturns']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdOrderreturnsReturnIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .orderreturns(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderreturns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdOrderreturnsReturnIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdOrderreturnsReturnIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .orderreturns(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderreturns']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orderreturns(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderreturns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['orderreturns']>['acknowledge']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderreturns']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orderreturns(toValue(params2))
        .labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderreturns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderreturns']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orderreturns(toValue(params2))
        .process.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orderreturns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/orders', toValue(params), keyArgs] as const
}

export function getMerchantIdOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['orders']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdOrdersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMerchantIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMerchantIdOrdersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).orders.get({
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

export function getMerchantIdOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/orders/{orderId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdOrdersOrderIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdOrdersOrderIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .orders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
        .acknowledge.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
        .cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
        .captureOrder.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
        .refunditem.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
        .refundorder.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
        .shipLineItems.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
        .testreturn.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client>['orders']
              >['updateLineItemShippingDetails']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['orders']
              >['updateLineItemShippingDetails']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .orders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/ordersbymerchantid/{merchantOrderId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdOrdersbymerchantidMerchantOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdOrdersbymerchantidMerchantOrderIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .ordersbymerchantid(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdOrdersbymerchantidMerchantOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdOrdersbymerchantidMerchantOrderIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .ordersbymerchantid(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).ordertrackingsignals.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
) {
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
      const { data, error } = await client(toValue(params))
        .pos(toValue(params2))
        .inventory.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
) {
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
      const { data, error } = await client(toValue(params))
        .pos(toValue(params2))
        .sale.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/pos/{targetMerchantId}/store',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdPosTargetMerchantIdStoreQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdPosTargetMerchantIdStoreQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .pos(toValue(params2))
        .store.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdPosTargetMerchantIdStoreQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdPosTargetMerchantIdStoreQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .pos(toValue(params2))
          .store.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
) {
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
      const { data, error } = await client(toValue(params))
        .pos(toValue(params2))
        .store.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/pos/{targetMerchantId}/store/{storeCode}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .pos(toValue(params2))
        .store(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .pos(toValue(params2))
          .store(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .pos(toValue(params2))
        .store(toValue(params3))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pos']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).productdeliverytime.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productdeliverytime']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/productdeliverytime/{productId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdProductdeliverytimeProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productdeliverytime']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdProductdeliverytimeProductIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .productdeliverytime(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productdeliverytime']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdProductdeliverytimeProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdProductdeliverytimeProductIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .productdeliverytime(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productdeliverytime']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .productdeliverytime(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productdeliverytime']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/products', toValue(params), keyArgs] as const
}

export function getMerchantIdProductsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['products']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdProductsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMerchantIdProductsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).products.get({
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

export function getPostMerchantIdProductsMutationKey() {
  return ['{merchantId}', '/{merchantId}/products', 'POST'] as const
}

export function getPostMerchantIdProductsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).products.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/products/{productId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdProductsProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdProductsProductIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .products(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdProductsProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdProductsProductIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .products(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .products(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .products(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .products(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['products']>['localinventory']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .products(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['products']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['productstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/productstatuses', toValue(params), keyArgs] as const
}

export function getMerchantIdProductstatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['productstatuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdProductstatusesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).productstatuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdProductstatusesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdProductstatusesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).productstatuses.get({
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

export function getMerchantIdProductstatusesProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productstatuses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/productstatuses/{productId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantIdProductstatusesProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productstatuses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdProductstatusesProductIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .productstatuses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productstatuses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdProductstatusesProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdProductstatusesProductIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .productstatuses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantIdProductstatusesProductIdRepricingreportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productstatuses']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/productstatuses/{productId}/repricingreports',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantIdProductstatusesProductIdRepricingreportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productstatuses']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdProductstatusesProductIdRepricingreportsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .productstatuses(toValue(params2))
        .repricingreports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['productstatuses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdProductstatusesProductIdRepricingreportsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdProductstatusesProductIdRepricingreportsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .productstatuses(toValue(params2))
          .repricingreports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).promotions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['promotions']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/promotions/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdPromotionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['promotions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['promotions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdPromotionsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .promotions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['promotions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdPromotionsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdPromotionsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .promotions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantIdPubsubnotificationsettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{merchantId}', '/{merchantId}/pubsubnotificationsettings', toValue(params)] as const
}

export function getMerchantIdPubsubnotificationsettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['pubsubnotificationsettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdPubsubnotificationsettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).pubsubnotificationsettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdPubsubnotificationsettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdPubsubnotificationsettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).pubsubnotificationsettings.get({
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

export function getPutMerchantIdPubsubnotificationsettingsMutationKey() {
  return ['{merchantId}', '/{merchantId}/pubsubnotificationsettings', 'PUT'] as const
}

export function getPutMerchantIdPubsubnotificationsettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).pubsubnotificationsettings.put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['quotas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/quotas', toValue(params), keyArgs] as const
}

export function getMerchantIdQuotasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['quotas']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdQuotasQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).quotas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMerchantIdQuotas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdQuotasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['quotas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMerchantIdQuotasQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).quotas.get({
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

export function getMerchantIdRecommendationsGenerateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['recommendations']['generate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/recommendations/generate',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMerchantIdRecommendationsGenerateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['recommendations']['generate']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdRecommendationsGenerateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).recommendations.generate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdRecommendationsGenerateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdRecommendationsGenerateQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).recommendations.generate.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).recommendations.reportInteraction.post(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/regions', toValue(params), keyArgs] as const
}

export function getMerchantIdRegionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['regions']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdRegionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMerchantIdRegions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMerchantIdRegionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).regions.get({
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

export function getPostMerchantIdRegionsMutationKey() {
  return ['{merchantId}', '/{merchantId}/regions', 'POST'] as const
}

export function getPostMerchantIdRegionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['regions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).regions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['regions']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/regions/{regionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdRegionsRegionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['regions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdRegionsRegionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .regions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['regions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdRegionsRegionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdRegionsRegionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .regions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['regions']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .regions(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['regions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['regions']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .regions(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['regions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).reports.search.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['repricingrules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/repricingrules', toValue(params), keyArgs] as const
}

export function getMerchantIdRepricingrulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['repricingrules']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdRepricingrulesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).repricingrules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdRepricingrulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdRepricingrulesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).repricingrules.get({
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

export function getPostMerchantIdRepricingrulesMutationKey() {
  return ['{merchantId}', '/{merchantId}/repricingrules', 'POST'] as const
}

export function getPostMerchantIdRepricingrulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).repricingrules.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['repricingrules']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/repricingrules/{ruleId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdRepricingrulesRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['repricingrules']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdRepricingrulesRuleIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .repricingrules(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['repricingrules']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdRepricingrulesRuleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdRepricingrulesRuleIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .repricingrules(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['repricingrules']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .repricingrules(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['repricingrules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['repricingrules']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['repricingrules']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .repricingrules(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['repricingrules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['repricingrules']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['repricingrules']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/repricingrules/{ruleId}/repricingreports',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantIdRepricingrulesRuleIdRepricingreportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['repricingrules']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdRepricingrulesRuleIdRepricingreportsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .repricingrules(toValue(params2))
        .repricingreports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['repricingrules']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdRepricingrulesRuleIdRepricingreportsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdRepricingrulesRuleIdRepricingreportsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .repricingrules(toValue(params2))
          .repricingreports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantIdReturnaddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['returnaddress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/returnaddress', toValue(params), keyArgs] as const
}

export function getMerchantIdReturnaddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['returnaddress']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdReturnaddressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).returnaddress.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdReturnaddressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdReturnaddressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).returnaddress.get({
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

export function getPostMerchantIdReturnaddressMutationKey() {
  return ['{merchantId}', '/{merchantId}/returnaddress', 'POST'] as const
}

export function getPostMerchantIdReturnaddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).returnaddress.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnaddress']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/returnaddress/{returnAddressId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdReturnaddressReturnAddressIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnaddress']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdReturnaddressReturnAddressIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .returnaddress(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnaddress']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdReturnaddressReturnAddressIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdReturnaddressReturnAddressIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .returnaddress(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnaddress']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .returnaddress(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnaddress']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['returnaddress']>['delete']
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

export function getMerchantIdReturnpolicyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{merchantId}', '/{merchantId}/returnpolicy', toValue(params)] as const
}

export function getMerchantIdReturnpolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['returnpolicy']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdReturnpolicyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).returnpolicy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdReturnpolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdReturnpolicyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).returnpolicy.get({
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

export function getPostMerchantIdReturnpolicyMutationKey() {
  return ['{merchantId}', '/{merchantId}/returnpolicy', 'POST'] as const
}

export function getPostMerchantIdReturnpolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).returnpolicy.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicy']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/returnpolicy/{returnPolicyId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdReturnpolicyReturnPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicy']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdReturnpolicyReturnPolicyIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .returnpolicy(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicy']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdReturnpolicyReturnPolicyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdReturnpolicyReturnPolicyIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .returnpolicy(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicy']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .returnpolicy(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMerchantIdReturnpolicyonlineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{merchantId}', '/{merchantId}/returnpolicyonline', toValue(params)] as const
}

export function getMerchantIdReturnpolicyonlineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['returnpolicyonline']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdReturnpolicyonlineQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).returnpolicyonline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdReturnpolicyonlineQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdReturnpolicyonlineQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).returnpolicyonline.get({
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

export function getPostMerchantIdReturnpolicyonlineMutationKey() {
  return ['{merchantId}', '/{merchantId}/returnpolicyonline', 'POST'] as const
}

export function getPostMerchantIdReturnpolicyonlineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).returnpolicyonline.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicyonline']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/returnpolicyonline/{returnPolicyId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdReturnpolicyonlineReturnPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicyonline']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdReturnpolicyonlineReturnPolicyIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .returnpolicyonline(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicyonline']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdReturnpolicyonlineReturnPolicyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdReturnpolicyonlineReturnPolicyIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .returnpolicyonline(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicyonline']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .returnpolicyonline(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicyonline']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicyonline']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .returnpolicyonline(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['returnpolicyonline']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['settlementreports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/settlementreports', toValue(params), keyArgs] as const
}

export function getMerchantIdSettlementreportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['settlementreports']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdSettlementreportsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).settlementreports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdSettlementreportsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdSettlementreportsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).settlementreports.get({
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

export function getMerchantIdSettlementreportsSettlementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['settlementreports']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/settlementreports/{settlementId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdSettlementreportsSettlementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['settlementreports']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdSettlementreportsSettlementIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .settlementreports(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['settlementreports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdSettlementreportsSettlementIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdSettlementreportsSettlementIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .settlementreports(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantIdSettlementreportsSettlementIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['settlementreports']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/settlementreports/{settlementId}/transactions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantIdSettlementreportsSettlementIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['settlementreports']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdSettlementreportsSettlementIdTransactionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .settlementreports(toValue(params2))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['settlementreports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdSettlementreportsSettlementIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdSettlementreportsSettlementIdTransactionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .settlementreports(toValue(params2))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantIdShippingsettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['shippingsettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/shippingsettings', toValue(params), keyArgs] as const
}

export function getMerchantIdShippingsettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['shippingsettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdShippingsettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).shippingsettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdShippingsettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdShippingsettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).shippingsettings.get({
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

export function getMerchantIdShippingsettingsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['shippingsettings']>[0]>,
) {
  return [
    '{merchantId}',
    '/{merchantId}/shippingsettings/{accountId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantIdShippingsettingsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['shippingsettings']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdShippingsettingsAccountIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .shippingsettings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['shippingsettings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdShippingsettingsAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdShippingsettingsAccountIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .shippingsettings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['shippingsettings']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .shippingsettings(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['shippingsettings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['shippingsettings']>['put']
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

export function getMerchantIdShoppingadsprogramQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{merchantId}', '/{merchantId}/shoppingadsprogram', toValue(params)] as const
}

export function getMerchantIdShoppingadsprogramQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['shoppingadsprogram']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdShoppingadsprogramQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).shoppingadsprogram.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdShoppingadsprogramQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdShoppingadsprogramQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).shoppingadsprogram.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).shoppingadsprogram.requestreview.post(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getMerchantIdSupportedCarriersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{merchantId}', '/{merchantId}/supportedCarriers', toValue(params)] as const
}

export function getMerchantIdSupportedCarriersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['supportedCarriers']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdSupportedCarriersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).supportedCarriers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdSupportedCarriersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdSupportedCarriersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).supportedCarriers.get({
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

export function getMerchantIdSupportedHolidaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{merchantId}', '/{merchantId}/supportedHolidays', toValue(params)] as const
}

export function getMerchantIdSupportedHolidaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['supportedHolidays']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdSupportedHolidaysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).supportedHolidays.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdSupportedHolidaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdSupportedHolidaysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).supportedHolidays.get({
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

export function getMerchantIdSupportedPickupServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{merchantId}', '/{merchantId}/supportedPickupServices', toValue(params)] as const
}

export function getMerchantIdSupportedPickupServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['supportedPickupServices']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantIdSupportedPickupServicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).supportedPickupServices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdSupportedPickupServicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantIdSupportedPickupServicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).supportedPickupServices.get({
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

export function getPostMerchantIdTestordersMutationKey() {
  return ['{merchantId}', '/{merchantId}/testorders', 'POST'] as const
}

export function getPostMerchantIdTestordersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testorders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).testorders.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['testorders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .testorders(toValue(params2))
        .advance.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['testorders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['testorders']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .testorders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['testorders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['testordertemplates']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/testordertemplates/{templateName}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantIdTestordertemplatesTemplateNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['testordertemplates']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantIdTestordertemplatesTemplateNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .testordertemplates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['testordertemplates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantIdTestordertemplatesTemplateNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantIdTestordertemplatesTemplateNameQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .testordertemplates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
