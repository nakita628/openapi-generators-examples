import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKeyKey() {
  return ['{api_key}'] as const
}

export function getApiKeyBalanceTransfersQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['balance-transfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{api_key}', '/{api_key}/balance-transfers', params, keyArgs] as const
}

export function getApiKeyBalanceTransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['balance-transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['balance-transfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['balance-transfers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['balance-transfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeyBalanceTransfersQueryKey>
  >({
    queryKey: getApiKeyBalanceTransfersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['balance-transfers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiKeyBalanceTransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['balance-transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['balance-transfers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['balance-transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeyBalanceTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['balance-transfers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiKeyBalanceTransfersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiKeyBalanceTransfersMutationKey() {
  return ['{api_key}', '/{api_key}/balance-transfers', 'POST'] as const
}

export function getPostApiKeyBalanceTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['balance-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['balance-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['balance-transfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['balance-transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeyBalanceTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['balance-transfers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiKeyBalanceTransfers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['balance-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['balance-transfers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['balance-transfers']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['balance-transfers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiKeyBalanceTransfersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiKeyCreditTransfersQueryKey(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['credit-transfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{api_key}', '/{api_key}/credit-transfers', params, keyArgs] as const
}

export function getApiKeyCreditTransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['credit-transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['credit-transfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options: Parameters<ReturnType<typeof client>['credit-transfers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['credit-transfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeyCreditTransfersQueryKey>
  >({
    queryKey: getApiKeyCreditTransfersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['credit-transfers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiKeyCreditTransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['credit-transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['credit-transfers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['credit-transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeyCreditTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['credit-transfers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiKeyCreditTransfersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiKeyCreditTransfersMutationKey() {
  return ['{api_key}', '/{api_key}/credit-transfers', 'POST'] as const
}

export function getPostApiKeyCreditTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['credit-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['credit-transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['credit-transfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['credit-transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeyCreditTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['credit-transfers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiKeyCreditTransfers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['credit-transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['credit-transfers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['credit-transfers']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['credit-transfers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiKeyCreditTransfersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiKeySubaccountsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{api_key}', '/{api_key}/subaccounts', params] as const
}

export function getApiKeySubaccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['subaccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['subaccounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['subaccounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['subaccounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeySubaccountsQueryKey>
  >({
    queryKey: getApiKeySubaccountsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).subaccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiKeySubaccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['subaccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['subaccounts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['subaccounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeySubaccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['subaccounts']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiKeySubaccountsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostApiKeySubaccountsMutationKey() {
  return ['{api_key}', '/{api_key}/subaccounts', 'POST'] as const
}

export function getPostApiKeySubaccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['subaccounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['subaccounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['subaccounts']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['subaccounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeySubaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).subaccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiKeySubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['subaccounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['subaccounts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['subaccounts']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['subaccounts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiKeySubaccountsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiKeySubaccountsSubaccountKeyQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['subaccounts']>[0],
) {
  return ['{api_key}', '/{api_key}/subaccounts/{subaccount_key}', params, params2] as const
}

export function getApiKeySubaccountsSubaccountKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['subaccounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['subaccounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['subaccounts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['subaccounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['subaccounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeySubaccountsSubaccountKeyQueryKey>
  >({
    queryKey: getApiKeySubaccountsSubaccountKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .subaccounts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiKeySubaccountsSubaccountKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['subaccounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['subaccounts']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['subaccounts']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['subaccounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiKeySubaccountsSubaccountKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['subaccounts']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiKeySubaccountsSubaccountKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPatchApiKeySubaccountsSubaccountKeyMutationKey() {
  return ['{api_key}', '/{api_key}/subaccounts/{subaccount_key}', 'PATCH'] as const
}

export function getPatchApiKeySubaccountsSubaccountKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['subaccounts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['subaccounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['subaccounts']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['subaccounts']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['subaccounts']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiKeySubaccountsSubaccountKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).subaccounts(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiKeySubaccountsSubaccountKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['subaccounts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['subaccounts']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['subaccounts']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['subaccounts']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['subaccounts']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiKeySubaccountsSubaccountKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiKeyTransferNumberMutationKey() {
  return ['{api_key}', '/{api_key}/transfer-number', 'POST'] as const
}

export function getPostApiKeyTransferNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['transfer-number']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['transfer-number']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['transfer-number']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['transfer-number']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeyTransferNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['transfer-number'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiKeyTransferNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['transfer-number']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['transfer-number']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['transfer-number']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['transfer-number']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiKeyTransferNumberMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
