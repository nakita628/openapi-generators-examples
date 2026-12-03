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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAccountGetBalanceQueryKey(
  options: Parameters<(typeof client.account)['get-balance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/get-balance', keyArgs] as const
}

export function getAccountGetBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account)['get-balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['get-balance']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.account)['get-balance']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account)['get-balance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGetBalanceQueryKey>
  >({
    queryKey: getAccountGetBalanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account['get-balance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountGetBalance<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account)['get-balance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['get-balance']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.account)['get-balance']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountGetBalanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.account)['get-balance']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountGetBalanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAccountRegisterSenderMutationKey() {
  return ['account', '/account/register-sender', 'POST'] as const
}

export function getPostAccountRegisterSenderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['register-sender']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account)['register-sender']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.account)['register-sender']['post']>[0]
      options: Parameters<(typeof client.account)['register-sender']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRegisterSenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account['register-sender'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountRegisterSender<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['register-sender']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.account)['register-sender']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.account)['register-sender']['post']>[0]
            options: Parameters<(typeof client.account)['register-sender']['post']>[1]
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
    const mutationDefaults = getPostAccountRegisterSenderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccountSettingsMutationKey() {
  return ['account', '/account/settings', 'POST'] as const
}

export function getPostAccountSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.settings.post>[0]
      options: Parameters<typeof client.account.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.account.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.settings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.settings.post>[0]
            options: Parameters<typeof client.account.settings.post>[1]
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
    const mutationDefaults = getPostAccountSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAccountTopUpMutationKey() {
  return ['account', '/account/top-up', 'POST'] as const
}

export function getPostAccountTopUpMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.account)['top-up']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account)['top-up']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.account)['top-up']['post']>[0]
      options: Parameters<(typeof client.account)['top-up']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountTopUpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account['top-up'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountTopUp<
  TError = Exclude<Awaited<ReturnType<(typeof client.account)['top-up']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.account)['top-up']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.account)['top-up']['post']>[0]
            options: Parameters<(typeof client.account)['top-up']['post']>[1]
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
    const mutationDefaults = getPostAccountTopUpMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountsApiKeySecretsQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{api_key}/secrets', params] as const
}

export function getAccountsApiKeySecretsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['secrets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['secrets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsApiKeySecretsQueryKey>
  >({
    queryKey: getAccountsApiKeySecretsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .secrets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsApiKeySecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['secrets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['secrets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsApiKeySecretsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['secrets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsApiKeySecretsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAccountsApiKeySecretsMutationKey() {
  return ['accounts', '/accounts/{api_key}/secrets', 'POST'] as const
}

export function getPostAccountsApiKeySecretsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['secrets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['secrets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['secrets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['secrets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsApiKeySecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAccountsApiKeySecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['secrets']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.accounts>['secrets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.accounts>['secrets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['secrets']['post']>[1]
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
    const mutationDefaults = getPostAccountsApiKeySecretsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountsApiKeySecretsSecretIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['secrets']>[0],
) {
  return ['accounts', '/accounts/{api_key}/secrets/{secret_id}', params, params2] as const
}

export function getAccountsApiKeySecretsSecretIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['secrets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['secrets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['secrets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['secrets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['secrets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsApiKeySecretsSecretIdQueryKey>
  >({
    queryKey: getAccountsApiKeySecretsSecretIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .secrets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsApiKeySecretsSecretId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['secrets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['secrets']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['secrets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['secrets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsApiKeySecretsSecretIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['secrets']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsApiKeySecretsSecretIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAccountsApiKeySecretsSecretIdMutationKey() {
  return ['accounts', '/accounts/{api_key}/secrets/{secret_id}', 'DELETE'] as const
}

export function getDeleteAccountsApiKeySecretsSecretIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['secrets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['secrets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['secrets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['secrets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['secrets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsApiKeySecretsSecretIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).secrets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountsApiKeySecretsSecretId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['secrets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['secrets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['secrets']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['secrets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['secrets']>['delete']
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
    const mutationDefaults = getDeleteAccountsApiKeySecretsSecretIdMutationOptions<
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
