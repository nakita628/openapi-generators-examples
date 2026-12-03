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

export function getAdclientsKey() {
  return ['adclients'] as const
}

export function getAlertsKey() {
  return ['alerts'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getSavedadstylesKey() {
  return ['savedadstyles'] as const
}

export function getAccountsQueryKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.get>[0]) {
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
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAccountsAccountIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}', params, keyArgs] as const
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
    queryKey: getAccountsAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsAccountIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createAccountsAccountIdAdclients<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['adclients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdAdclientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['adclients']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountsAccountIdAdclientsAdClientIdAdcodeQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['adcode']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adcode',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdAdcodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adcode']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adcode']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['adcode']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adcode']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdcodeQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdAdcodeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .adcode.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdAdclientsAdClientIdAdcode<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adcode']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adcode']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['adcode']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdcodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['adcode']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdAdcodeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAccountsAccountIdAdclientsAdClientIdAdunits<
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
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId<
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
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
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
  }, queryClient)
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
) {
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}/adcode',
    params,
    params2,
    params3,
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

export function createAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode<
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
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
      >['adcode']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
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
  }, queryClient)
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
    >['customchannels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}/customchannels',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['customchannels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['customchannels']['get']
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
    >['customchannels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
          >['customchannels']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryKey(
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
        .customchannels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['customchannels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
        >['customchannels']['get']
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
                >['customchannels']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['adunits']
      >['customchannels']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountsAccountIdAdclientsAdClientIdCustomchannelsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/customchannels',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdCustomchannelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdCustomchannelsQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdCustomchannelsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .customchannels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdAdclientsAdClientIdCustomchannels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdCustomchannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdCustomchannelsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
  >[0],
) {
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/customchannels/{customChannelId}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .customchannels(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
    >['adunits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/customchannels/{customChannelId}/adunits',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
        >['adunits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
        >['adunits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
    >['adunits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
          >['adunits']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryKey
    >
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .customchannels(params3)
        .adunits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
        >['adunits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
        >['adunits']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
                >['adunits']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['adclients']>['customchannels']
      >['adunits']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountsAccountIdAdclientsAdClientIdUrlchannelsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['urlchannels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/adclients/{adClientId}/urlchannels',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdAdclientsAdClientIdUrlchannelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['urlchannels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['urlchannels']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['adclients']>['urlchannels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['adclients']>['urlchannels']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdUrlchannelsQueryKey>
  >({
    queryKey: getAccountsAccountIdAdclientsAdClientIdUrlchannelsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .adclients(params2)
        .urlchannels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdAdclientsAdClientIdUrlchannels<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['urlchannels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['adclients']>['urlchannels']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['adclients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['adclients']>['urlchannels']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdAdclientsAdClientIdUrlchannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['adclients']>['urlchannels']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAdclientsAdClientIdUrlchannelsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAccountsAccountIdAlertsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['alerts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/alerts', params, keyArgs] as const
}

export function getAccountsAccountIdAlertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['alerts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['alerts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdAlertsQueryKey>
  >({
    queryKey: getAccountsAccountIdAlertsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .alerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdAlerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['alerts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['alerts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['alerts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdAlertsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['alerts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdAlertsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAccountsAccountIdAlertsAlertIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/alerts/{alertId}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdAlertsAlertIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['alerts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['alerts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['alerts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['alerts']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['alerts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdAlertsAlertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).alerts(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAccountsAccountIdAlertsAlertId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['alerts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['alerts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['alerts']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['alerts']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['alerts']>['delete']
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
    const mutationDefaults = getDeleteAccountsAccountIdAlertsAlertIdMutationOptions<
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

export function getAccountsAccountIdPaymentsQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/payments', params] as const
}

export function getAccountsAccountIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdPaymentsQueryKey>
  >({
    queryKey: getAccountsAccountIdPaymentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['payments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['payments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdPaymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAccountsAccountIdReports<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['reports']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAccountsAccountIdReportsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountsAccountIdReportsSavedQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['reports']['saved']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/reports/saved', params, keyArgs] as const
}

export function getAccountsAccountIdReportsSavedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['saved']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['saved']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['reports']['saved']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['saved']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdReportsSavedQueryKey>
  >({
    queryKey: getAccountsAccountIdReportsSavedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .reports.saved.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdReportsSaved<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['saved']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['saved']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['reports']['saved']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdReportsSavedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['reports']['saved']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdReportsSavedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountsAccountIdReportsSavedReportIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['reports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['reports']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/reports/{savedReportId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdReportsSavedReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['reports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['reports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['reports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['reports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['reports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdReportsSavedReportIdQueryKey>
  >({
    queryKey: getAccountsAccountIdReportsSavedReportIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .reports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdReportsSavedReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['reports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['reports']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['reports']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['reports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdReportsSavedReportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['reports']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdReportsSavedReportIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAccountsAccountIdSavedadstylesQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['savedadstyles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/savedadstyles', params, keyArgs] as const
}

export function getAccountsAccountIdSavedadstylesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['savedadstyles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdSavedadstylesQueryKey>
  >({
    queryKey: getAccountsAccountIdSavedadstylesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .savedadstyles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdSavedadstyles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdSavedadstylesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['savedadstyles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdSavedadstylesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAccountsAccountIdSavedadstylesSavedAdStyleIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['savedadstyles']>[0],
) {
  return [
    'accounts',
    '/accounts/{accountId}/savedadstyles/{savedAdStyleId}',
    params,
    params2,
  ] as const
}

export function getAccountsAccountIdSavedadstylesSavedAdStyleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['savedadstyles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdSavedadstylesSavedAdStyleIdQueryKey>
  >({
    queryKey: getAccountsAccountIdSavedadstylesSavedAdStyleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .savedadstyles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountIdSavedadstylesSavedAdStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accounts>[0],
  params2: () => Parameters<ReturnType<typeof client.accounts>['savedadstyles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdSavedadstylesSavedAdStyleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['savedadstyles']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountsAccountIdSavedadstylesSavedAdStyleIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAdclients<
  TData = Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.adclients.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.adclients.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdclientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.adclients.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdclientsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAdclientsAdClientIdAdunitsQueryKey(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['adunits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['adclients', '/adclients/{adClientId}/adunits', params, keyArgs] as const
}

export function getAdclientsAdClientIdAdunitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['adunits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['adunits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  options?: Parameters<ReturnType<typeof client.adclients>['adunits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.adclients>['adunits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdAdunitsQueryKey>
  >({
    queryKey: getAdclientsAdClientIdAdunitsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .adunits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdclientsAdClientIdAdunits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['adunits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.adclients>['adunits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.adclients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.adclients>['adunits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdclientsAdClientIdAdunitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['adunits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdAdunitsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAdclientsAdClientIdAdunitsAdUnitIdQueryKey(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['adunits']>[0],
) {
  return ['adclients', '/adclients/{adClientId}/adunits/{adUnitId}', params, params2] as const
}

export function getAdclientsAdClientIdAdunitsAdUnitIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['adunits']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.adclients>['adunits']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdAdunitsAdUnitIdQueryKey>
  >({
    queryKey: getAdclientsAdClientIdAdunitsAdUnitIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .adunits(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdclientsAdClientIdAdunitsAdUnitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.adclients>[0],
  params2: () => Parameters<ReturnType<typeof client.adclients>['adunits']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdclientsAdClientIdAdunitsAdUnitIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.adclients>['adunits']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdAdunitsAdUnitIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['adunits']>[0],
) {
  return [
    'adclients',
    '/adclients/{adClientId}/adunits/{adUnitId}/adcode',
    params,
    params2,
  ] as const
}

export function getAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['adcode']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['adcode']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['adunits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.adclients>['adunits']>['adcode']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['adcode']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey>
  >({
    queryKey: getAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .adunits(params2)
        .adcode.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdclientsAdClientIdAdunitsAdUnitIdAdcode<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['adcode']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.adclients>['adunits']>['adcode']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.adclients>[0],
  params2: () => Parameters<ReturnType<typeof client.adclients>['adunits']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.adclients>['adunits']>['adcode']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.adclients>['adunits']>['adcode']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdAdunitsAdUnitIdAdcodeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryKey(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['adunits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.adclients>['adunits']>['customchannels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'adclients',
    '/adclients/{adClientId}/adunits/{adUnitId}/customchannels',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.adclients>['adunits']>['customchannels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.adclients>['adunits']>['customchannels']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['adunits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.adclients>['adunits']>['customchannels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.adclients>['adunits']>['customchannels']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryKey>
  >({
    queryKey: getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .adunits(params2)
        .customchannels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdclientsAdClientIdAdunitsAdUnitIdCustomchannels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.adclients>['adunits']>['customchannels']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.adclients>['adunits']>['customchannels']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.adclients>[0],
  params2: () => Parameters<ReturnType<typeof client.adclients>['adunits']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.adclients>['adunits']>['customchannels']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.adclients>['adunits']>['customchannels']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAdclientsAdClientIdCustomchannels<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.adclients>['customchannels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdclientsAdClientIdCustomchannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['customchannels']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdCustomchannelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAdclientsAdClientIdCustomchannelsCustomChannelId<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.adclients>['customchannels']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdCustomchannelsCustomChannelIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryKey(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.adclients>['customchannels']>['adunits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'adclients',
    '/adclients/{adClientId}/customchannels/{customChannelId}/adunits',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.adclients>['customchannels']>['adunits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.adclients>['customchannels']>['adunits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.adclients>[0],
  params2: Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.adclients>['customchannels']>['adunits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.adclients>['customchannels']>['adunits']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryKey>
  >({
    queryKey: getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .adclients(params)
        .customchannels(params2)
        .adunits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.adclients>['customchannels']>['adunits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.adclients>['customchannels']>['adunits']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.adclients>[0],
  params2: () => Parameters<ReturnType<typeof client.adclients>['customchannels']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.adclients>['customchannels']>['adunits']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.adclients>['customchannels']>['adunits']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAdclientsAdClientIdUrlchannels<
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
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.adclients>['urlchannels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdclientsAdClientIdUrlchannelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.adclients>['urlchannels']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdclientsAdClientIdUrlchannelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAlertsQueryKey(options?: Parameters<typeof client.alerts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alerts', '/alerts', keyArgs] as const
}

export function getAlertsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(options?: Parameters<typeof client.alerts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsQueryKey>
  >({
    queryKey: getAlertsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlerts<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAlertsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlertsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAlertsAlertIdMutationKey() {
  return ['alerts', '/alerts/{alertId}', 'DELETE'] as const
}

export function getDeleteAlertsAlertIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.alerts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.alerts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.alerts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAlertsAlertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alerts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAlertsAlertId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.alerts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.alerts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.alerts>['delete']>[1]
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
    const mutationDefaults = getDeleteAlertsAlertIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMetadataDimensionsQueryKey() {
  return ['metadata', '/metadata/dimensions'] as const
}

export function getMetadataDimensionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.dimensions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.dimensions.get>>['error'], null>,
>(options?: Parameters<typeof client.metadata.dimensions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.dimensions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataDimensionsQueryKey>
  >({
    queryKey: getMetadataDimensionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata.dimensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataDimensions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.dimensions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.dimensions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata.dimensions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataDimensionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.dimensions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetadataDimensionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetadataMetricsQueryKey() {
  return ['metadata', '/metadata/metrics'] as const
}

export function getMetadataMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metadata.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metadata.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataMetricsQueryKey>
  >({
    queryKey: getMetadataMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetadataMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metadata.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.metrics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metadata.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetadataMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.metrics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetadataMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPaymentsQueryKey() {
  return ['payments', '/payments'] as const
}

export function getPaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsQueryKey>
  >({
    queryKey: getPaymentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPayments<
  TData = Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPaymentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createReports<
  TData = Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reports.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReportsSavedQueryKey(options?: Parameters<typeof client.reports.saved.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/saved', keyArgs] as const
}

export function getReportsSavedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reports.saved.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.saved.get>>['error'], null>,
>(options?: Parameters<typeof client.reports.saved.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reports.saved.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsSavedQueryKey>
  >({
    queryKey: getReportsSavedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reports.saved.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReportsSaved<
  TData = Extract<Awaited<ReturnType<typeof client.reports.saved.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.saved.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reports.saved.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReportsSavedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.saved.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReportsSavedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReportsSavedReportIdQueryKey(
  params: Parameters<typeof client.reports>[0],
  options?: Parameters<ReturnType<typeof client.reports>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/{savedReportId}', params, keyArgs] as const
}

export function getReportsSavedReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports>[0],
  options?: Parameters<ReturnType<typeof client.reports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReportsSavedReportIdQueryKey>
  >({
    queryKey: getReportsSavedReportIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReportsSavedReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReportsSavedReportIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReportsSavedReportIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSavedadstylesQueryKey(options?: Parameters<typeof client.savedadstyles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['savedadstyles', '/savedadstyles', keyArgs] as const
}

export function getSavedadstylesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.savedadstyles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.savedadstyles.get>>['error'], null>,
>(options?: Parameters<typeof client.savedadstyles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.savedadstyles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSavedadstylesQueryKey>
  >({
    queryKey: getSavedadstylesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.savedadstyles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSavedadstyles<
  TData = Extract<Awaited<ReturnType<typeof client.savedadstyles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.savedadstyles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.savedadstyles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSavedadstylesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.savedadstyles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSavedadstylesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSavedadstylesSavedAdStyleIdQueryKey(
  params: Parameters<typeof client.savedadstyles>[0],
) {
  return ['savedadstyles', '/savedadstyles/{savedAdStyleId}', params] as const
}

export function getSavedadstylesSavedAdStyleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.savedadstyles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.savedadstyles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.savedadstyles>[0],
  options?: Parameters<ReturnType<typeof client.savedadstyles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.savedadstyles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSavedadstylesSavedAdStyleIdQueryKey>
  >({
    queryKey: getSavedadstylesSavedAdStyleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .savedadstyles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSavedadstylesSavedAdStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.savedadstyles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.savedadstyles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.savedadstyles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.savedadstyles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSavedadstylesSavedAdStyleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.savedadstyles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSavedadstylesSavedAdStyleIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
