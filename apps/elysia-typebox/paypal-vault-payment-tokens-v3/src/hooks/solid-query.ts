import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getV3VaultPaymentTokensQueryKey(
  options: Parameters<(typeof client.v3.vault)['payment-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/vault/payment-tokens', keyArgs] as const
}

export function getV3VaultPaymentTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v3.vault)['payment-tokens']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3VaultPaymentTokensQueryKey>
  >({
    queryKey: getV3VaultPaymentTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.vault['payment-tokens'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3VaultPaymentTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3VaultPaymentTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v3.vault)['payment-tokens']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV3VaultPaymentTokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV3VaultPaymentTokensMutationKey() {
  return ['v3', '/v3/vault/payment-tokens', 'POST'] as const
}

export function getPostV3VaultPaymentTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[0]
      options?: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3VaultPaymentTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.vault['payment-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3VaultPaymentTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[0]
            options?: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[1]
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
    const mutationDefaults = getPostV3VaultPaymentTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3VaultPaymentTokensIdQueryKey(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
) {
  return ['v3', '/v3/vault/payment-tokens/{id}', params] as const
}

export function getV3VaultPaymentTokensIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3VaultPaymentTokensIdQueryKey>
  >({
    queryKey: getV3VaultPaymentTokensIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.vault['payment-tokens'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3VaultPaymentTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3VaultPaymentTokensIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3VaultPaymentTokensIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV3VaultPaymentTokensIdMutationKey() {
  return ['v3', '/v3/vault/payment-tokens/{id}', 'DELETE'] as const
}

export function getDeleteV3VaultPaymentTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3VaultPaymentTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.vault['payment-tokens'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV3VaultPaymentTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']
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
    const mutationDefaults = getDeleteV3VaultPaymentTokensIdMutationOptions<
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

export function getPostV3VaultSetupTokensMutationKey() {
  return ['v3', '/v3/vault/setup-tokens', 'POST'] as const
}

export function getPostV3VaultSetupTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[0]
      options?: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3VaultSetupTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.vault['setup-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3VaultSetupTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[0]
            options?: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[1]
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
    const mutationDefaults = getPostV3VaultSetupTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3VaultSetupTokensIdQueryKey(
  params: Parameters<(typeof client.v3.vault)['setup-tokens']>[0],
) {
  return ['v3', '/v3/vault/setup-tokens/{id}', params] as const
}

export function getV3VaultSetupTokensIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['setup-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3VaultSetupTokensIdQueryKey>
  >({
    queryKey: getV3VaultSetupTokensIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.vault['setup-tokens'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3VaultSetupTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v3.vault)['setup-tokens']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3VaultSetupTokensIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3VaultSetupTokensIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
