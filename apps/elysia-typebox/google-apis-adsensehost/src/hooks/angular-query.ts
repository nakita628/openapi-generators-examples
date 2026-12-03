import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAdclientsKey() {
  return ['adclients'] as const
}

export function getAssociationsessionsKey() {
  return ['associationsessions'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getAccountsQueryKey(options: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accounts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAccountsAccountIdQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}', params] as const
}

export function getAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdQueryKey>
  >({
    queryKey: getAccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsAccountIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getAccountsAccountIdAdclientsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['adclients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/adclients', params, keyArgs] as const
}

export function getAccountsAccountIdAdclientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['adclients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdAdclients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['adclients']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAccountsAccountIdAdclientsAdClientIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
) {
  return ['accounts', '/accounts/{accountId}/adclients/{adClientId}', params, params2] as const
}

export function getAccountsAccountIdAdclientsAdClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdAdclientsAdClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adunits',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdAdunitsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdAdclientsAdClientIdAdunits<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey() {
  return ['accounts', '/accounts/{accountId}/adclients/{adClientId}/adunits', 'PUT'] as const
}

export function getPutAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAccountsAccountIdAdclientsAdClientIdAdunits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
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

export function getPostAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey() {
  return ['accounts', '/accounts/{accountId}/adclients/{adClientId}/adunits', 'POST'] as const
}

export function getPostAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountsAccountIdAdclientsAdClientIdAdunits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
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

export function getPatchAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey() {
  return ['accounts', '/accounts/{accountId}/adclients/{adClientId}/adunits', 'PATCH'] as const
}

export function getPatchAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsAccountIdAdclientsAdClientIdAdunitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAccountsAccountIdAdclientsAdClientIdAdunits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAccountsAccountIdAdclientsAdClientIdAdunitsMutationOptions<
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

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
) {
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdMutationKey() {
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
    >['adcode']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}/adcode',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['adcode']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['adcode']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
    >['adcode']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
          >['adcode']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adunits(params3)
        .adcode.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['adcode']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['adcode']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
              >['adcode']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
      >['adcode']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAccountsAccountIdReportsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/reports', params, keyArgs] as const
}

export function getAccountsAccountIdReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdReportsQueryKey>
  >({
    queryKey: getAccountsAccountIdReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .reports.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountsAccountIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['reports']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountsAccountIdReportsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAdclientsQueryKey(options?: Parameters<typeof client.adclients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adclients', '/adclients', keyArgs] as const
}

export function getAdclientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adclients.get>>['error'], null>,
>(options?: Parameters<typeof client.adclients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsQueryKey>
  >({
    queryKey: getAdclientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.adclients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAdclients<
  TData = Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adclients.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.adclients.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdclientsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAdclientsAdClientIdQueryKey(params: Parameters<typeof client.adclients>[0]) {
  return ['adclients', '/adclients/{adClientId}', params] as const
}

export function getAdclientsAdClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdQueryKey>
  >({
    queryKey: getAdclientsAdClientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdclientsAdClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.adclients>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAdclientsAdClientIdCustomchannelsQueryKey(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adclients', '/adclients/{adClientId}/customchannels', params, keyArgs] as const
}

export function getAdclientsAdClientIdCustomchannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdCustomchannelsQueryKey>
  >({
    queryKey: getAdclientsAdClientIdCustomchannelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .customchannels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdclientsAdClientIdCustomchannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.adclients>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdCustomchannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdCustomchannelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutAdclientsAdClientIdCustomchannelsMutationKey() {
  return ['adclients', '/adclients/{adClientId}/customchannels', 'PUT'] as const
}

export function getPutAdclientsAdClientIdCustomchannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adclients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.adclients>['customchannels']['put']>[0]
      options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdclientsAdClientIdCustomchannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adclients(params).customchannels.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAdclientsAdClientIdCustomchannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.adclients>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.adclients>['customchannels']['put']>[0]
          options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdclientsAdClientIdCustomchannelsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAdclientsAdClientIdCustomchannelsMutationKey() {
  return ['adclients', '/adclients/{adClientId}/customchannels', 'POST'] as const
}

export function getPostAdclientsAdClientIdCustomchannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adclients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.adclients>['customchannels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdclientsAdClientIdCustomchannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adclients(params).customchannels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdclientsAdClientIdCustomchannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.adclients>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.adclients>['customchannels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdclientsAdClientIdCustomchannelsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchAdclientsAdClientIdCustomchannelsMutationKey() {
  return ['adclients', '/adclients/{adClientId}/customchannels', 'PATCH'] as const
}

export function getPatchAdclientsAdClientIdCustomchannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adclients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.adclients>['customchannels']['patch']>[0]
      options: Parameters<ReturnType<typeof client.adclients>['customchannels']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAdclientsAdClientIdCustomchannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adclients(params).customchannels.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchAdclientsAdClientIdCustomchannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.adclients>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.adclients>['customchannels']['patch']>[0]
          options: Parameters<ReturnType<typeof client.adclients>['customchannels']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAdclientsAdClientIdCustomchannelsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
) {
  return [
    'adclients',
    '/adclients/{adClientId}/customchannels/{customChannelId}',
    params,
    params2,
  ] as const
}

export function getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey>
  >({
    queryKey: getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .customchannels(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdclientsAdClientIdCustomchannelsCustomChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.adclients>[0],
  params2: () => Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteAdclientsAdClientIdCustomchannelsCustomChannelIdMutationKey() {
  return [
    'adclients',
    '/adclients/{adClientId}/customchannels/{customChannelId}',
    'DELETE',
  ] as const
}

export function getDeleteAdclientsAdClientIdCustomchannelsCustomChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdclientsAdClientIdCustomchannelsCustomChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .adclients(params)
        .customchannels(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdclientsAdClientIdCustomchannelsCustomChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.adclients>[0],
  params2: () => Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.adclients>['customchannels']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAdclientsAdClientIdCustomchannelsCustomChannelIdMutationOptions<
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

export function getAdclientsAdClientIdUrlchannelsQueryKey(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adclients', '/adclients/{adClientId}/urlchannels', params, keyArgs] as const
}

export function getAdclientsAdClientIdUrlchannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdUrlchannelsQueryKey>
  >({
    queryKey: getAdclientsAdClientIdUrlchannelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .urlchannels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAdclientsAdClientIdUrlchannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.adclients>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdclientsAdClientIdUrlchannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdUrlchannelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAdclientsAdClientIdUrlchannelsMutationKey() {
  return ['adclients', '/adclients/{adClientId}/urlchannels', 'POST'] as const
}

export function getPostAdclientsAdClientIdUrlchannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.adclients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.adclients>['urlchannels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdclientsAdClientIdUrlchannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adclients(params).urlchannels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAdclientsAdClientIdUrlchannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.adclients>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.adclients>['urlchannels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdclientsAdClientIdUrlchannelsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAdclientsAdClientIdUrlchannelsUrlChannelIdMutationKey() {
  return ['adclients', '/adclients/{adClientId}/urlchannels/{urlChannelId}', 'DELETE'] as const
}

export function getDeleteAdclientsAdClientIdUrlchannelsUrlChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['urlchannels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdclientsAdClientIdUrlchannelsUrlChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .adclients(params)
        .urlchannels(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAdclientsAdClientIdUrlchannelsUrlChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.adclients>[0],
  params2: () => Parameters<ReturnType<typeof client.adclients>['urlchannels']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.adclients>['urlchannels']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdclientsAdClientIdUrlchannelsUrlChannelIdMutationOptions<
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

export function getAssociationsessionsStartQueryKey(
  options: Parameters<typeof client.associationsessions.start.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associationsessions', '/associationsessions/start', keyArgs] as const
}

export function getAssociationsessionsStartQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.associationsessions.start.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associationsessions.start.get>>['error'], null>,
>(options: Parameters<typeof client.associationsessions.start.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.associationsessions.start.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationsessionsStartQueryKey>
  >({
    queryKey: getAssociationsessionsStartQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.associationsessions.start.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAssociationsessionsStart<
  TData = Extract<
    Awaited<ReturnType<typeof client.associationsessions.start.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associationsessions.start.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.associationsessions.start.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsessionsStartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.associationsessions.start.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAssociationsessionsStartQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAssociationsessionsVerifyQueryKey(
  options: Parameters<typeof client.associationsessions.verify.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associationsessions', '/associationsessions/verify', keyArgs] as const
}

export function getAssociationsessionsVerifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.associationsessions.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.associationsessions.verify.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.associationsessions.verify.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.associationsessions.verify.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationsessionsVerifyQueryKey>
  >({
    queryKey: getAssociationsessionsVerifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.associationsessions.verify.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAssociationsessionsVerify<
  TData = Extract<
    Awaited<ReturnType<typeof client.associationsessions.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.associationsessions.verify.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.associationsessions.verify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsessionsVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.associationsessions.verify.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAssociationsessionsVerifyQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReportsQueryKey(options: Parameters<typeof client.reports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports', keyArgs] as const
}

export function getReportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(options: Parameters<typeof client.reports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsQueryKey>
  >({
    queryKey: getReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReports<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
