import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAccountsAuthinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.authinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.authinfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.accounts.authinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAuthinfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.authinfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsAuthinfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccountsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.batch.post>[0]
            options?: Parameters<typeof client.accounts.batch.post>[1]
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
    const mutationDefaults = getPostAccountsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccountsAccountIdCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdCredentialsMutationOptions<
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

export function createAccountsAccountIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdLabelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['labels']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdLabelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountsAccountIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdLabelsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAccountsAccountIdLabelsLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['labels']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountsAccountIdLabelsLabelIdMutationOptions<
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

export function createPatchAccountsAccountIdLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['labels']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['labels']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountsAccountIdLabelsLabelIdMutationOptions<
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

export function createAccountsAccountIdReturncarrier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdReturncarrierQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['returncarrier']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdReturncarrierQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountsAccountIdReturncarrier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['returncarrier']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdReturncarrierMutationOptions<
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

export function createDeleteAccountsAccountIdReturncarrierCarrierAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['returncarrier']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAccountsAccountIdReturncarrierCarrierAccountIdMutationOptions<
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

export function createPatchAccountsAccountIdReturncarrierCarrierAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['returncarrier']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['returncarrier']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountsAccountIdReturncarrierCarrierAccountIdMutationOptions<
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

export function createPostAccountstatusesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.accountstatuses.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountstatusesBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAccounttaxBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.accounttax.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccounttaxBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostDatafeedsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datafeeds.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.datafeeds.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.datafeeds.batch.post>[0]
            options?: Parameters<typeof client.datafeeds.batch.post>[1]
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
    const mutationDefaults = getPostDatafeedsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostDatafeedstatusesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datafeedstatuses.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDatafeedstatusesBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostLiasettingsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.liasettings.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLiasettingsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createLiasettingsPosdataproviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLiasettingsPosdataprovidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.liasettings.posdataproviders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiasettingsPosdataprovidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostLocalinventoryBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.localinventory.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLocalinventoryBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostPosBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pos.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pos.batch.post>[0]
            options?: Parameters<typeof client.pos.batch.post>[1]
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
    const mutationDefaults = getPostPosBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostProductsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.products.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.products.batch.post>[0]
            options?: Parameters<typeof client.products.batch.post>[1]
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
    const mutationDefaults = getPostProductsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostProductstatusesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.productstatuses.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductstatusesBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostRegionalinventoryBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.regionalinventory.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRegionalinventoryBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostReturnaddressBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.returnaddress.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReturnaddressBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostReturnpolicyBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.returnpolicy.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReturnpolicyBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostShippingsettingsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.shippingsettings.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShippingsettingsBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCssGroupIdCsses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['csses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCssGroupIdCssesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['csses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCssGroupIdCssesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCssGroupIdCssesCssDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['csses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['csses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCssGroupIdCssesCssDomainIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['csses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCssGroupIdCssesCssDomainIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostCssGroupIdCssesCssDomainIdUpdatelabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['csses']>['updatelabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['csses']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCssGroupIdCssesCssDomainIdUpdatelabelsMutationOptions<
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

export function createMerchantIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdAccountsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdAccountsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMerchantIdAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdAccountsAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdAccountsAccountIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutMerchantIdAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMerchantIdAccountsAccountIdMutationOptions<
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

export function createDeleteMerchantIdAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdAccountsAccountIdMutationOptions<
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

export function createPostMerchantIdAccountsAccountIdClaimwebsite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdAccountsAccountIdClaimwebsiteMutationOptions<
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

export function createPostMerchantIdAccountsAccountIdLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdAccountsAccountIdLinkMutationOptions<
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

export function createMerchantIdAccountsAccountIdListlinks<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdAccountsAccountIdListlinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['listlinks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdAccountsAccountIdListlinksQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdAccountsAccountIdRequestphoneverification<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostMerchantIdAccountsAccountIdRequestphoneverificationMutationOptions<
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

export function createPostMerchantIdAccountsAccountIdUpdatelabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['updatelabels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdAccountsAccountIdUpdatelabelsMutationOptions<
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

export function createPostMerchantIdAccountsAccountIdVerifyphonenumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['verifyphonenumber']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdAccountsAccountIdVerifyphonenumberMutationOptions<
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

export function createMerchantIdAccountstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdAccountstatusesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['accountstatuses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdAccountstatusesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdAccountstatusesAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accountstatuses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdAccountstatusesAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdAccountstatusesAccountIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdAccounttax<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdAccounttaxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['accounttax']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdAccounttaxQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdAccounttaxAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounttax']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdAccounttaxAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdAccounttaxAccountIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutMerchantIdAccounttaxAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['accounttax']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMerchantIdAccounttaxAccountIdMutationOptions<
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

export function createMerchantIdBuyongoogleprogramsRegionCode<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdBuyongoogleprogramsRegionCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdBuyongoogleprogramsRegionCodeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPatchMerchantIdBuyongoogleprogramsRegionCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMerchantIdBuyongoogleprogramsRegionCodeMutationOptions<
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

export function createPostMerchantIdBuyongoogleprogramsRegionCodeActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdBuyongoogleprogramsRegionCodeActivateMutationOptions<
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

export function createPostMerchantIdBuyongoogleprogramsRegionCodeOnboard<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['onboard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdBuyongoogleprogramsRegionCodeOnboardMutationOptions<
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

export function createPostMerchantIdBuyongoogleprogramsRegionCodePause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['buyongoogleprograms']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdBuyongoogleprogramsRegionCodePauseMutationOptions<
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

export function createPostMerchantIdBuyongoogleprogramsRegionCodeRequestreview<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['buyongoogleprograms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostMerchantIdBuyongoogleprogramsRegionCodeRequestreviewMutationOptions<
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

export function createMerchantIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['collections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdCollectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdCollections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdCollectionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMerchantIdCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['collections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdCollectionsCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['collections']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdCollectionsCollectionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteMerchantIdCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['collections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdCollectionsCollectionIdMutationOptions<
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

export function createMerchantIdCollectionstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['collectionstatuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdCollectionstatusesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['collectionstatuses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdCollectionstatusesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdCollectionstatusesCollectionId<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['collectionstatuses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdCollectionstatusesCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['collectionstatuses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdCollectionstatusesCollectionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdConversionsources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdConversionsourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['conversionsources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdConversionsourcesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdConversionsources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['conversionsources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdConversionsourcesMutationOptions<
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

export function createMerchantIdConversionsourcesConversionSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['conversionsources']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdConversionsourcesConversionSourceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['conversionsources']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdConversionsourcesConversionSourceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteMerchantIdConversionsourcesConversionSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['conversionsources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdConversionsourcesConversionSourceIdMutationOptions<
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

export function createPatchMerchantIdConversionsourcesConversionSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['conversionsources']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['conversionsources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMerchantIdConversionsourcesConversionSourceIdMutationOptions<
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

export function createMerchantIdDatafeeds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdDatafeedsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['datafeeds']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdDatafeedsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdDatafeeds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdDatafeedsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMerchantIdDatafeedsDatafeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdDatafeedsDatafeedIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdDatafeedsDatafeedIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutMerchantIdDatafeedsDatafeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMerchantIdDatafeedsDatafeedIdMutationOptions<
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

export function createDeleteMerchantIdDatafeedsDatafeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdDatafeedsDatafeedIdMutationOptions<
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

export function createPostMerchantIdDatafeedsDatafeedIdFetchNow<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdDatafeedsDatafeedIdFetchNowMutationOptions<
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

export function createMerchantIdDatafeedstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdDatafeedstatusesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['datafeedstatuses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdDatafeedstatusesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdDatafeedstatusesDatafeedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['datafeedstatuses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdDatafeedstatusesDatafeedIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdDatafeedstatusesDatafeedIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdFreelistingsprogram<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['freelistingsprogram']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdFreelistingsprogramQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['freelistingsprogram']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdFreelistingsprogramQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdFreelistingsprogramRequestreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['freelistingsprogram']['requestreview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdFreelistingsprogramRequestreviewMutationOptions<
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

export function createMerchantIdLiasettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdLiasettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['liasettings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdLiasettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdLiasettingsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdLiasettingsAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdLiasettingsAccountIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutMerchantIdLiasettingsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMerchantIdLiasettingsAccountIdMutationOptions<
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

export function createMerchantIdLiasettingsAccountIdAccessiblegmbaccounts<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdLiasettingsAccountIdRequestgmbaccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdLiasettingsAccountIdRequestgmbaccessMutationOptions<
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

export function createPostMerchantIdLiasettingsAccountIdRequestinventoryverificationCountry<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['liasettings']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMerchantIdLiasettingsAccountIdSetinventoryverificationcontact<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostMerchantIdLiasettingsAccountIdSetinventoryverificationcontactMutationOptions<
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

export function createPostMerchantIdLiasettingsAccountIdSetposdataprovider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdLiasettingsAccountIdSetposdataproviderMutationOptions<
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

export function createPostMerchantIdOrderinvoicesOrderIdCreateChargeInvoice<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orderinvoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceMutationOptions<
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

export function createPostMerchantIdOrderinvoicesOrderIdCreateRefundInvoice<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orderinvoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceMutationOptions<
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

export function createMerchantIdOrderreportsDisbursements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdOrderreportsDisbursementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['orderreports']['disbursements']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdOrderreportsDisbursementsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdOrderreportsDisbursementsDisbursementIdTransactions<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['orderreports']['disbursements']>['transactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdOrderreturns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdOrderreturnsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['orderreturns']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdOrderreturnsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdOrderreturnsCreateOrderReturn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['orderreturns']['createOrderReturn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrderreturnsCreateOrderReturnMutationOptions<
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

export function createMerchantIdOrderreturnsReturnId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdOrderreturnsReturnIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdOrderreturnsReturnIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdOrderreturnsReturnIdAcknowledge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['acknowledge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrderreturnsReturnIdAcknowledgeMutationOptions<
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

export function createPostMerchantIdOrderreturnsReturnIdLabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['labels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrderreturnsReturnIdLabelsMutationOptions<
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

export function createPostMerchantIdOrderreturnsReturnIdProcess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['process']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrderreturnsReturnIdProcessMutationOptions<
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

export function createMerchantIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['orders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMerchantIdOrdersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMerchantIdOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdOrdersOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdOrdersOrderIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdOrdersOrderIdAcknowledge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdAcknowledgeMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdCancelMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdCancelLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdCancelLineItemMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdCaptureOrder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['captureOrder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdCaptureOrderMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdInStoreRefundLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdInStoreRefundLineItemMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdRefunditem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refunditem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdRefunditemMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdRefundorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refundorder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdRefundorderMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdRejectReturnLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdRejectReturnLineItemMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdReturnRefundLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdReturnRefundLineItemMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdSetLineItemMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdSetLineItemMetadataMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdShipLineItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdShipLineItemsMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdTestreturn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdTestreturnMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdUpdateLineItemShippingDetails<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdUpdateMerchantOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdUpdateMerchantOrderIdMutationOptions<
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

export function createPostMerchantIdOrdersOrderIdUpdateShipment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['orders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdersOrderIdUpdateShipmentMutationOptions<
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

export function createMerchantIdOrdersbymerchantidMerchantOrderId<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdOrdersbymerchantidMerchantOrderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdOrdersbymerchantidMerchantOrderIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdOrdertrackingsignals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['ordertrackingsignals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdOrdertrackingsignalsMutationOptions<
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

export function createPostMerchantIdPosTargetMerchantIdInventory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['pos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdPosTargetMerchantIdInventoryMutationOptions<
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

export function createPostMerchantIdPosTargetMerchantIdSale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['pos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdPosTargetMerchantIdSaleMutationOptions<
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

export function createMerchantIdPosTargetMerchantIdStore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['pos']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdPosTargetMerchantIdStoreQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdPosTargetMerchantIdStoreQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdPosTargetMerchantIdStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['pos']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdPosTargetMerchantIdStoreMutationOptions<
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

export function createMerchantIdPosTargetMerchantIdStoreStoreCode<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['pos']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdPosTargetMerchantIdStoreStoreCodeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteMerchantIdPosTargetMerchantIdStoreStoreCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['pos']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdPosTargetMerchantIdStoreStoreCodeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMerchantIdProductdeliverytime<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['productdeliverytime']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdProductdeliverytimeMutationOptions<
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

export function createMerchantIdProductdeliverytimeProductId<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['productdeliverytime']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdProductdeliverytimeProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['productdeliverytime']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdProductdeliverytimeProductIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteMerchantIdProductdeliverytimeProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['productdeliverytime']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['productdeliverytime']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdProductdeliverytimeProductIdMutationOptions<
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

export function createMerchantIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdProductsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['products']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdProductsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdProductsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMerchantIdProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['products']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdProductsProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdProductsProductIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteMerchantIdProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['products']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdProductsProductIdMutationOptions<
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

export function createPatchMerchantIdProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['products']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMerchantIdProductsProductIdMutationOptions<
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

export function createPostMerchantIdProductsProductIdLocalinventory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['products']>['localinventory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['products']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdProductsProductIdLocalinventoryMutationOptions<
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

export function createPostMerchantIdProductsProductIdRegionalinventory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['products']>['regionalinventory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['products']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdProductsProductIdRegionalinventoryMutationOptions<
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

export function createMerchantIdProductstatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdProductstatusesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['productstatuses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdProductstatusesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdProductstatusesProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdProductstatusesProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdProductstatusesProductIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdProductstatusesProductIdRepricingreports<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['productstatuses']>['repricingreports']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdProductstatusesProductIdRepricingreportsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdPromotionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMerchantIdPromotionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['promotions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['promotions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdPromotionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['promotions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdPromotionsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdPubsubnotificationsettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdPubsubnotificationsettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['pubsubnotificationsettings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdPubsubnotificationsettingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutMerchantIdPubsubnotificationsettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pubsubnotificationsettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMerchantIdPubsubnotificationsettingsMutationOptions<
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

export function createMerchantIdQuotas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['quotas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdQuotasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['quotas']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMerchantIdQuotasQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMerchantIdRecommendationsGenerate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['recommendations']['generate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdRecommendationsGenerateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['recommendations']['generate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdRecommendationsGenerateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdRecommendationsReportInteraction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['recommendations']['reportInteraction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdRecommendationsReportInteractionMutationOptions<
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

export function createMerchantIdRegions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['regions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdRegionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['regions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMerchantIdRegionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostMerchantIdRegions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['regions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdRegionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMerchantIdRegionsRegionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['regions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdRegionsRegionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['regions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdRegionsRegionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteMerchantIdRegionsRegionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['regions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdRegionsRegionIdMutationOptions<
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

export function createPatchMerchantIdRegionsRegionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['regions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['regions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMerchantIdRegionsRegionIdMutationOptions<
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

export function createPostMerchantIdReportsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['reports']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdReportsSearchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMerchantIdRepricingrules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdRepricingrulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['repricingrules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdRepricingrulesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdRepricingrules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['repricingrules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdRepricingrulesMutationOptions<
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

export function createMerchantIdRepricingrulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdRepricingrulesRuleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['repricingrules']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdRepricingrulesRuleIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteMerchantIdRepricingrulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdRepricingrulesRuleIdMutationOptions<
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

export function createPatchMerchantIdRepricingrulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['repricingrules']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMerchantIdRepricingrulesRuleIdMutationOptions<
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

export function createMerchantIdRepricingrulesRuleIdRepricingreports<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['repricingrules']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['repricingrules']>['repricingreports']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdRepricingrulesRuleIdRepricingreportsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdReturnaddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdReturnaddressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['returnaddress']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdReturnaddressQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdReturnaddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnaddress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdReturnaddressMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMerchantIdReturnaddressReturnAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['returnaddress']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdReturnaddressReturnAddressIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['returnaddress']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdReturnaddressReturnAddressIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteMerchantIdReturnaddressReturnAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnaddress']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['returnaddress']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdReturnaddressReturnAddressIdMutationOptions<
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

export function createMerchantIdReturnpolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdReturnpolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['returnpolicy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdReturnpolicyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdReturnpolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdReturnpolicyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMerchantIdReturnpolicyReturnPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['returnpolicy']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdReturnpolicyReturnPolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicy']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdReturnpolicyReturnPolicyIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteMerchantIdReturnpolicyReturnPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicy']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['returnpolicy']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdReturnpolicyReturnPolicyIdMutationOptions<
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

export function createMerchantIdReturnpolicyonline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdReturnpolicyonlineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['returnpolicyonline']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdReturnpolicyonlineQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdReturnpolicyonline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['returnpolicyonline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdReturnpolicyonlineMutationOptions<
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

export function createMerchantIdReturnpolicyonlineReturnPolicyId<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdReturnpolicyonlineReturnPolicyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdReturnpolicyonlineReturnPolicyIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteMerchantIdReturnpolicyonlineReturnPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMerchantIdReturnpolicyonlineReturnPolicyIdMutationOptions<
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

export function createPatchMerchantIdReturnpolicyonlineReturnPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['returnpolicyonline']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['returnpolicyonline']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMerchantIdReturnpolicyonlineReturnPolicyIdMutationOptions<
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

export function createMerchantIdSettlementreports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['settlementreports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdSettlementreportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['settlementreports']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdSettlementreportsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdSettlementreportsSettlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['settlementreports']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdSettlementreportsSettlementIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['settlementreports']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdSettlementreportsSettlementIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdSettlementreportsSettlementIdTransactions<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['settlementreports']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['settlementreports']>['transactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdSettlementreportsSettlementIdTransactionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdShippingsettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdShippingsettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['shippingsettings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdShippingsettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdShippingsettingsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['shippingsettings']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdShippingsettingsAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdShippingsettingsAccountIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutMerchantIdShippingsettingsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['shippingsettings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMerchantIdShippingsettingsAccountIdMutationOptions<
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

export function createMerchantIdShoppingadsprogram<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['shoppingadsprogram']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdShoppingadsprogramQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['shoppingadsprogram']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdShoppingadsprogramQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdShoppingadsprogramRequestreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['shoppingadsprogram']['requestreview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdShoppingadsprogramRequestreviewMutationOptions<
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

export function createMerchantIdSupportedCarriers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdSupportedCarriersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['supportedCarriers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdSupportedCarriersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdSupportedHolidays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdSupportedHolidaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['supportedHolidays']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdSupportedHolidaysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMerchantIdSupportedPickupServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdSupportedPickupServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['supportedPickupServices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdSupportedPickupServicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMerchantIdTestorders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testorders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdTestordersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMerchantIdTestordersOrderIdAdvance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['testorders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdTestordersOrderIdAdvanceMutationOptions<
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

export function createPostMerchantIdTestordersOrderIdCancelByCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['testorders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMerchantIdTestordersOrderIdCancelByCustomerMutationOptions<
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

export function createMerchantIdTestordertemplatesTemplateName<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['testordertemplates']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMerchantIdTestordertemplatesTemplateNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMerchantIdTestordertemplatesTemplateNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
