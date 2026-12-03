import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getBlockKey() {
  return ['block'] as const
}

export function getBlockchainKey() {
  return ['blockchain'] as const
}

export function getContractKey() {
  return ['contract'] as const
}

export function getEchoKey() {
  return ['echo'] as const
}

export function getErc20Key() {
  return ['erc20'] as const
}

export function getKeyKey() {
  return ['key'] as const
}

export function getTransactionKey() {
  return ['transaction'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getWalletKey() {
  return ['wallet'] as const
}

export function getOptionsIndexMutationKey() {
  return ['', '/', 'OPTIONS'] as const
}

export function getOptionsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsIndexMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.options>[0] },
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
    const mutationDefaults = getOptionsIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccountMutationKey() {
  return ['account', '/account', 'POST'] as const
}

export function getPostAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.account.post>[0]
      options?: Parameters<typeof client.account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.account.post>[0]
            options?: Parameters<typeof client.account.post>[1]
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
    const mutationDefaults = getPostAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsAccountMutationKey() {
  return ['account', '/account', 'OPTIONS'] as const
}

export function getOptionsAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.account.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAccountMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.account.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.account.options>[0] },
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
    const mutationDefaults = getOptionsAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountIdQueryKey(params: Parameters<typeof client.account>[0]) {
  return ['account', '/account/{id}', params] as const
}

export function getAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.account>[0],
  options?: Parameters<ReturnType<typeof client.account>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.account>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdQueryKey>
  >({
    queryKey: getAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .account(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.account>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.account>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOptionsAccountIdMutationKey() {
  return ['account', '/account/{id}', 'OPTIONS'] as const
}

export function getOptionsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.account>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsAccountIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.account(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account>['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.account>['options']>[0] },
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
    const mutationDefaults = getOptionsAccountIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBlockQueryKey() {
  return ['block', '/block'] as const
}

export function getBlockQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.block.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.block.get>>['error'], null>,
>(options?: Parameters<typeof client.block.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.block.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlockQueryKey>
  >({
    queryKey: getBlockQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.block.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBlock<
  TData = Extract<Awaited<ReturnType<typeof client.block.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.block.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.block.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBlockQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.block.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlockQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsBlockMutationKey() {
  return ['block', '/block', 'OPTIONS'] as const
}

export function getOptionsBlockMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.block.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.block.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.block.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsBlockMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.block.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsBlock<
  TError = Exclude<Awaited<ReturnType<typeof client.block.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.block.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.block.options>[0] },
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
    const mutationDefaults = getOptionsBlockMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBlockIdQueryKey(params: Parameters<typeof client.block>[0]) {
  return ['block', '/block/{id}', params] as const
}

export function getBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.block>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.block>[0],
  options?: Parameters<ReturnType<typeof client.block>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.block>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlockIdQueryKey>
  >({
    queryKey: getBlockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .block(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.block>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.block>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.block>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.block>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlockIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.block>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlockIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOptionsBlockIdMutationKey() {
  return ['block', '/block/{id}', 'OPTIONS'] as const
}

export function getOptionsBlockIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.block>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.block>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.block>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.block>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsBlockIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.block(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsBlockId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.block>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.block>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.block>['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.block>['options']>[0] },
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
    const mutationDefaults = getOptionsBlockIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBlockIdTransactionQueryKey(params: Parameters<typeof client.block>[0]) {
  return ['block', '/block/{id}/transaction', params] as const
}

export function getBlockIdTransactionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.block>[0],
  options?: Parameters<ReturnType<typeof client.block>['transaction']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlockIdTransactionQueryKey>
  >({
    queryKey: getBlockIdTransactionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .block(params)
        .transaction.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBlockIdTransaction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.block>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlockIdTransactionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.block>['transaction']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlockIdTransactionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOptionsBlockIdTransactionMutationKey() {
  return ['block', '/block/{id}/transaction', 'OPTIONS'] as const
}

export function getOptionsBlockIdTransactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.block>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.block>['transaction']['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsBlockIdTransactionMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.block(params).transaction.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsBlockIdTransaction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.block>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.block>['transaction']['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.block>['transaction']['options']>[0] },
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
    const mutationDefaults = getOptionsBlockIdTransactionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBlockIdTransactionIndexQueryKey(
  params: Parameters<typeof client.block>[0],
  params2: Parameters<ReturnType<typeof client.block>['transaction']>[0],
) {
  return ['block', '/block/{id}/transaction/{index}', params, params2] as const
}

export function getBlockIdTransactionIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.block>[0],
  params2: Parameters<ReturnType<typeof client.block>['transaction']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlockIdTransactionIndexQueryKey>
  >({
    queryKey: getBlockIdTransactionIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .block(params)
        .transaction(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBlockIdTransactionIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.block>[0],
  params2: () => Parameters<ReturnType<typeof client.block>['transaction']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlockIdTransactionIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.block>['transaction']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlockIdTransactionIndexQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOptionsBlockIdTransactionIndexMutationKey() {
  return ['block', '/block/{id}/transaction/{index}', 'OPTIONS'] as const
}

export function getOptionsBlockIdTransactionIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.block>[0],
  params2: Parameters<ReturnType<typeof client.block>['transaction']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['options']>>,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<ReturnType<ReturnType<typeof client.block>['transaction']>['options']>[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsBlockIdTransactionIndexMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.block(params).transaction(params2).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsBlockIdTransactionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.block>[0],
  params2: () => Parameters<ReturnType<typeof client.block>['transaction']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.block>['transaction']>['options']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<
              ReturnType<ReturnType<typeof client.block>['transaction']>['options']
            >[0]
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
    const mutationDefaults = getOptionsBlockIdTransactionIndexMutationOptions<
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

export function getBlockchainQueryKey() {
  return ['blockchain', '/blockchain'] as const
}

export function getBlockchainQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.blockchain.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blockchain.get>>['error'], null>,
>(options?: Parameters<typeof client.blockchain.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.blockchain.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlockchainQueryKey>
  >({
    queryKey: getBlockchainQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.blockchain.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBlockchain<
  TData = Extract<Awaited<ReturnType<typeof client.blockchain.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blockchain.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.blockchain.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBlockchainQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blockchain.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlockchainQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsBlockchainMutationKey() {
  return ['blockchain', '/blockchain', 'OPTIONS'] as const
}

export function getOptionsBlockchainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.blockchain.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.blockchain.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.blockchain.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsBlockchainMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.blockchain.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsBlockchain<
  TError = Exclude<Awaited<ReturnType<typeof client.blockchain.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.blockchain.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.blockchain.options>[0] },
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
    const mutationDefaults = getOptionsBlockchainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBlockchainIdQueryKey(params: Parameters<typeof client.blockchain>[0]) {
  return ['blockchain', '/blockchain/{id}', params] as const
}

export function getBlockchainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.blockchain>[0],
  options?: Parameters<ReturnType<typeof client.blockchain>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlockchainIdQueryKey>
  >({
    queryKey: getBlockchainIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blockchain(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBlockchainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.blockchain>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blockchain>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBlockchainIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blockchain>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlockchainIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOptionsBlockchainIdMutationKey() {
  return ['blockchain', '/blockchain/{id}', 'OPTIONS'] as const
}

export function getOptionsBlockchainIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blockchain>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.blockchain>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blockchain>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.blockchain>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsBlockchainIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.blockchain(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsBlockchainId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blockchain>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.blockchain>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.blockchain>['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.blockchain>['options']>[0] },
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
    const mutationDefaults = getOptionsBlockchainIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostContractMutationKey() {
  return ['contract', '/contract', 'POST'] as const
}

export function getPostContractMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contract.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contract.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.contract.post>[0]
      options?: Parameters<typeof client.contract.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contract.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostContract<
  TError = Exclude<Awaited<ReturnType<typeof client.contract.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contract.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.contract.post>[0]
            options?: Parameters<typeof client.contract.post>[1]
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
    const mutationDefaults = getPostContractMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsContractMutationKey() {
  return ['contract', '/contract', 'OPTIONS'] as const
}

export function getOptionsContractMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contract.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contract.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.contract.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsContractMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.contract.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsContract<
  TError = Exclude<Awaited<ReturnType<typeof client.contract.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contract.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.contract.options>[0] },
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
    const mutationDefaults = getOptionsContractMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getContractIdQueryKey(params: Parameters<typeof client.contract>[0]) {
  return ['contract', '/contract/{id}', params] as const
}

export function getContractIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contract>[0],
  options?: Parameters<ReturnType<typeof client.contract>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContractIdQueryKey>
  >({
    queryKey: getContractIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contract(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createContractId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.contract>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contract>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContractIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contract>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContractIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostContractIdMutationKey() {
  return ['contract', '/contract/{id}', 'POST'] as const
}

export function getPostContractIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contract>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contract>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contract>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contract>['post']>[0]
      options?: Parameters<ReturnType<typeof client.contract>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContractIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contract(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostContractId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contract>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contract>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contract>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.contract>['post']>[0]
            options?: Parameters<ReturnType<typeof client.contract>['post']>[1]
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
    const mutationDefaults = getPostContractIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsContractIdMutationKey() {
  return ['contract', '/contract/{id}', 'OPTIONS'] as const
}

export function getOptionsContractIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contract>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contract>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contract>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.contract>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsContractIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.contract(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsContractId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contract>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.contract>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contract>['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.contract>['options']>[0] },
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
    const mutationDefaults = getOptionsContractIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsEchoMutationKey() {
  return ['echo', '/echo', 'OPTIONS'] as const
}

export function getOptionsEchoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.echo.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.echo.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.echo.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsEchoMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.echo.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsEcho<
  TError = Exclude<Awaited<ReturnType<typeof client.echo.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.echo.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.echo.options>[0] },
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
    const mutationDefaults = getOptionsEchoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getErc20QueryKey() {
  return ['erc20', '/erc20'] as const
}

export function getErc20QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.erc20.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.erc20.get>>['error'], null>,
>(options?: Parameters<typeof client.erc20.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.erc20.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getErc20QueryKey>
  >({
    queryKey: getErc20QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.erc20.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createErc20<
  TData = Extract<Awaited<ReturnType<typeof client.erc20.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.erc20.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.erc20.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getErc20QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.erc20.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getErc20QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostErc20MutationKey() {
  return ['erc20', '/erc20', 'POST'] as const
}

export function getPostErc20MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.erc20.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.erc20.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.erc20.post>[0]
      options?: Parameters<typeof client.erc20.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostErc20MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.erc20.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostErc20<
  TError = Exclude<Awaited<ReturnType<typeof client.erc20.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.erc20.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.erc20.post>[0]
            options?: Parameters<typeof client.erc20.post>[1]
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
    const mutationDefaults = getPostErc20MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsErc20MutationKey() {
  return ['erc20', '/erc20', 'OPTIONS'] as const
}

export function getOptionsErc20MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.erc20.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.erc20.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.erc20.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsErc20MutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.erc20.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsErc20<
  TError = Exclude<Awaited<ReturnType<typeof client.erc20.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.erc20.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.erc20.options>[0] },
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
    const mutationDefaults = getOptionsErc20MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getErc20AddressQueryKey(params: Parameters<typeof client.erc20>[0]) {
  return ['erc20', '/erc20/{address}', params] as const
}

export function getErc20AddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.erc20>[0],
  options?: Parameters<ReturnType<typeof client.erc20>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getErc20AddressQueryKey>
  >({
    queryKey: getErc20AddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .erc20(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createErc20Address<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.erc20>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.erc20>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getErc20AddressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.erc20>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getErc20AddressQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostErc20AddressMutationKey() {
  return ['erc20', '/erc20/{address}', 'POST'] as const
}

export function getPostErc20AddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.erc20>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.erc20>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.erc20>['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.erc20>['post']>[0]
      options?: Parameters<ReturnType<typeof client.erc20>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostErc20AddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.erc20(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostErc20Address<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.erc20>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.erc20>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.erc20>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.erc20>['post']>[0]
            options?: Parameters<ReturnType<typeof client.erc20>['post']>[1]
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
    const mutationDefaults = getPostErc20AddressMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsErc20AddressMutationKey() {
  return ['erc20', '/erc20/{address}', 'OPTIONS'] as const
}

export function getOptionsErc20AddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.erc20>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.erc20>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.erc20>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.erc20>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsErc20AddressMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.erc20(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsErc20Address<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.erc20>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.erc20>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.erc20>['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.erc20>['options']>[0] },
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
    const mutationDefaults = getOptionsErc20AddressMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getKeyQueryKey(options?: Parameters<typeof client.key.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['key', '/key', keyArgs] as const
}

export function getKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.key.get>>['error'], null>,
>(options?: Parameters<typeof client.key.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.key.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeyQueryKey>
  >({
    queryKey: getKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.key.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKey<
  TData = Extract<Awaited<ReturnType<typeof client.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.key.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.key.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.key.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostKeyMutationKey() {
  return ['key', '/key', 'POST'] as const
}

export function getPostKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.key.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.key.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.key.post>[0]
      options?: Parameters<typeof client.key.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.key.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.key.post>[0]
            options?: Parameters<typeof client.key.post>[1]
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
    const mutationDefaults = getPostKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsKeyMutationKey() {
  return ['key', '/key', 'OPTIONS'] as const
}

export function getOptionsKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.key.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.key.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.key.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsKeyMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.key.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.key.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.key.options>[0] },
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
    const mutationDefaults = getOptionsKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteKeyKeyMutationKey() {
  return ['key', '/key/{key}', 'DELETE'] as const
}

export function getDeleteKeyKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.key>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.key>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteKeyKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.key>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.key>['delete']>[1]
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
    const mutationDefaults = getDeleteKeyKeyMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsKeyKeyMutationKey() {
  return ['key', '/key/{key}', 'OPTIONS'] as const
}

export function getOptionsKeyKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.key>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.key>['options']>>, { error: null }>['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.key>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsKeyKeyMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.key(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsKeyKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['options']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.key>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.key>['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.key>['options']>[0] },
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
    const mutationDefaults = getOptionsKeyKeyMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTransactionMutationKey() {
  return ['transaction', '/transaction', 'POST'] as const
}

export function getPostTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transaction.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.transaction.post>[0]
      options?: Parameters<typeof client.transaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transaction.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.transaction.post>[0]
            options?: Parameters<typeof client.transaction.post>[1]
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
    const mutationDefaults = getPostTransactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsTransactionMutationKey() {
  return ['transaction', '/transaction', 'OPTIONS'] as const
}

export function getOptionsTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transaction.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.transaction.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsTransactionMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.transaction.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.transaction.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.transaction.options>[0] },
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
    const mutationDefaults = getOptionsTransactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTransactionHashQueryKey(params: Parameters<typeof client.transaction>[0]) {
  return ['transaction', '/transaction/{hash}', params] as const
}

export function getTransactionHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transaction>[0],
  options?: Parameters<ReturnType<typeof client.transaction>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionHashQueryKey>
  >({
    queryKey: getTransactionHashQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transaction(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTransactionHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.transaction>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionHashQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transaction>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTransactionHashQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOptionsTransactionHashMutationKey() {
  return ['transaction', '/transaction/{hash}', 'OPTIONS'] as const
}

export function getOptionsTransactionHashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transaction>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transaction>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.transaction>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsTransactionHashMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.transaction(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsTransactionHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transaction>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transaction>['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.transaction>['options']>[0] },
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
    const mutationDefaults = getOptionsTransactionHashMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTransactionHashReceiptQueryKey(
  params: Parameters<typeof client.transaction>[0],
) {
  return ['transaction', '/transaction/{hash}/receipt', params] as const
}

export function getTransactionHashReceiptQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transaction>[0],
  options?: Parameters<ReturnType<typeof client.transaction>['receipt']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionHashReceiptQueryKey>
  >({
    queryKey: getTransactionHashReceiptQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transaction(params)
        .receipt.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTransactionHashReceipt<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.transaction>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTransactionHashReceiptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transaction>['receipt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTransactionHashReceiptQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOptionsTransactionHashReceiptMutationKey() {
  return ['transaction', '/transaction/{hash}/receipt', 'OPTIONS'] as const
}

export function getOptionsTransactionHashReceiptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transaction>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.transaction>['receipt']['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsTransactionHashReceiptMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.transaction(params).receipt.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsTransactionHashReceipt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transaction>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transaction>['receipt']['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.transaction>['receipt']['options']>[0] },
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
    const mutationDefaults = getOptionsTransactionHashReceiptMutationOptions<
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

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOptionsVersionMutationKey() {
  return ['version', '/version', 'OPTIONS'] as const
}

export function getOptionsVersionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.version.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.version.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.version.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsVersionMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.version.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.version.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.version.options>[0] },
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
    const mutationDefaults = getOptionsVersionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWalletQueryKey() {
  return ['wallet', '/wallet'] as const
}

export function getWalletQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wallet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.get>>['error'], null>,
>(options?: Parameters<typeof client.wallet.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wallet.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWalletQueryKey>
  >({
    queryKey: getWalletQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wallet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWallet<
  TData = Extract<Awaited<ReturnType<typeof client.wallet.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.wallet.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWalletQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wallet.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWalletQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostWalletMutationKey() {
  return ['wallet', '/wallet', 'POST'] as const
}

export function getPostWalletMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wallet.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.wallet.post>[0]
      options?: Parameters<typeof client.wallet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWallet<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.wallet.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.wallet.post>[0]
            options?: Parameters<typeof client.wallet.post>[1]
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
    const mutationDefaults = getPostWalletMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsWalletMutationKey() {
  return ['wallet', '/wallet', 'OPTIONS'] as const
}

export function getOptionsWalletMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wallet.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.wallet.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsWalletMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.wallet.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsWallet<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.wallet.options>>, { error: null }>['data'],
          TError,
          { options?: Parameters<typeof client.wallet.options>[0] },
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
    const mutationDefaults = getOptionsWalletMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWalletAccountQueryKey() {
  return ['wallet', '/wallet/account'] as const
}

export function getWalletAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wallet.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.account.get>>['error'], null>,
>(options?: Parameters<typeof client.wallet.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wallet.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWalletAccountQueryKey>
  >({
    queryKey: getWalletAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wallet.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWalletAccount<
  TData = Extract<Awaited<ReturnType<typeof client.wallet.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.wallet.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWalletAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wallet.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWalletAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostWalletAccountMutationKey() {
  return ['wallet', '/wallet/account', 'POST'] as const
}

export function getPostWalletAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wallet.account.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.wallet.account.post>[0]
      options?: Parameters<typeof client.wallet.account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWalletAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.wallet.account.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.wallet.account.post>[0]
            options?: Parameters<typeof client.wallet.account.post>[1]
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
    const mutationDefaults = getPostWalletAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsWalletAccountMutationKey() {
  return ['wallet', '/wallet/account', 'OPTIONS'] as const
}

export function getOptionsWalletAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.account.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.wallet.account.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.wallet.account.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsWalletAccountMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.wallet.account.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsWalletAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet.account.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.wallet.account.options>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<typeof client.wallet.account.options>[0] },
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
    const mutationDefaults = getOptionsWalletAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWalletAccountIdQueryKey(params: Parameters<typeof client.wallet.account>[0]) {
  return ['wallet', '/wallet/account/{id}', params] as const
}

export function getWalletAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.account>[0],
  options?: Parameters<ReturnType<typeof client.wallet.account>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletAccountIdQueryKey>
  >({
    queryKey: getWalletAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wallet
        .account(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWalletAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.wallet.account>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet.account>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWalletAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wallet.account>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWalletAccountIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOptionsWalletAccountIdMutationKey() {
  return ['wallet', '/wallet/account/{id}', 'OPTIONS'] as const
}

export function getOptionsWalletAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallet.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet.account>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.wallet.account>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsWalletAccountIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.wallet.account(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsWalletAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.wallet.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet.account>['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.wallet.account>['options']>[0] },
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
    const mutationDefaults = getOptionsWalletAccountIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWalletAccountIdContractMutationKey() {
  return ['wallet', '/wallet/account/{id}/contract', 'POST'] as const
}

export function getPostWalletAccountIdContractMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['contract']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallet.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet.account>['contract']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wallet.account>['contract']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wallet.account>['contract']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletAccountIdContractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.account(params).contract.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWalletAccountIdContract<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['contract']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.wallet.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet.account>['contract']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wallet.account>['contract']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wallet.account>['contract']['post']>[1]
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
    const mutationDefaults = getPostWalletAccountIdContractMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWalletAccountIdErc20MutationKey() {
  return ['wallet', '/wallet/account/{id}/erc20', 'POST'] as const
}

export function getPostWalletAccountIdErc20MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['erc20']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallet.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet.account>['erc20']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wallet.account>['erc20']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wallet.account>['erc20']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletAccountIdErc20MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.account(params).erc20.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWalletAccountIdErc20<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['erc20']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.wallet.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet.account>['erc20']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wallet.account>['erc20']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wallet.account>['erc20']['post']>[1]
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
    const mutationDefaults = getPostWalletAccountIdErc20MutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWalletAccountIdPayMutationKey() {
  return ['wallet', '/wallet/account/{id}/pay', 'POST'] as const
}

export function getPostWalletAccountIdPayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallet.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wallet.account>['pay']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wallet.account>['pay']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletAccountIdPayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.account(params).pay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWalletAccountIdPay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.wallet.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.wallet.account>['pay']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wallet.account>['pay']['post']>[1]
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
    const mutationDefaults = getPostWalletAccountIdPayMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOptionsWalletAccountIdPayMutationKey() {
  return ['wallet', '/wallet/account/{id}/pay', 'OPTIONS'] as const
}

export function getOptionsWalletAccountIdPayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wallet.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.wallet.account>['pay']['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsWalletAccountIdPayMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.wallet.account(params).pay.options(options)
      if (error) throw error
      return data
    },
  })
}

export function createOptionsWalletAccountIdPay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.wallet.account>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet.account>['pay']['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.wallet.account>['pay']['options']>[0] },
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
    const mutationDefaults = getOptionsWalletAccountIdPayMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
