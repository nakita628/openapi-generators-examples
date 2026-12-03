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

export function get_20100401Key() {
  return ['2010-04-01'] as const
}

export function get20100401AccountsJsonQueryKey(
  options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts.json', keyArgs] as const
}

export function get20100401AccountsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsJsonQueryKey>
  >({
    queryKey: get20100401AccountsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']['Accounts.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20100401AccountsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20100401AccountsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20100401AccountsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20100401AccountsJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts.json', 'POST'] as const
}

export function getPost20100401AccountsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[0]
      options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']['Accounts.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2010-04-01']['Accounts.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[0]
          options?: Parameters<(typeof client)['2010-04-01']['Accounts.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20100401AccountsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAddressesJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Addresses.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAddressesJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidAddressesJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidAddressesJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Addresses.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAddressesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidAddressesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAddressesJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAddressesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidAddressesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAddressesJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidAddressesJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Addresses.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidAddressesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidAddressesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Addresses.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidAddressesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidAddressesJsonMutationOptions<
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

export function get20100401AccountsAccountSidApplicationsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Applications.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidApplicationsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidApplicationsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidApplicationsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Applications.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidApplicationsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidApplicationsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidApplicationsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidApplicationsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidApplicationsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidApplicationsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidApplicationsJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Applications.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidApplicationsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidApplicationsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Applications.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidApplicationsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Applications.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidApplicationsJsonMutationOptions<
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

export function get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AuthorizedConnectApps.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['AuthorizedConnectApps.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAuthorizedConnectAppsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['AuthorizedConnectApps.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAuthorizedConnectAppsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['AuthorizedConnectApps.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AuthorizedConnectApps.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAuthorizedConnectAppsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['AvailablePhoneNumbers.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['AvailablePhoneNumbers.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAvailablePhoneNumbersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['AvailablePhoneNumbers.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Local.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/Local.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Local.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Local.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Local.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
          >['Local.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryKey
    >
  >({
    queryKey: get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .AvailablePhoneNumbers(params2)
        ['Local.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Local.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Local.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['Local.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Local.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Local.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Local.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['Local.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Local.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeLocalJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['MachineToMachine.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/MachineToMachine.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['MachineToMachine.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['MachineToMachine.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['MachineToMachine.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
          >['MachineToMachine.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .AvailablePhoneNumbers(params2)
        ['MachineToMachine.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['MachineToMachine.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['MachineToMachine.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['MachineToMachine.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['MachineToMachine.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['MachineToMachine.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['MachineToMachine.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['MachineToMachine.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['MachineToMachine.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMachineToMachineJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Mobile.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/Mobile.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Mobile.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Mobile.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Mobile.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
          >['Mobile.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryKey
    >
  >({
    queryKey: get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .AvailablePhoneNumbers(params2)
        ['Mobile.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Mobile.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Mobile.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['Mobile.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Mobile.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Mobile.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Mobile.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['Mobile.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Mobile.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeMobileJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['National.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/National.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['National.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['National.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['National.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
          >['National.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryKey
    >
  >({
    queryKey: get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .AvailablePhoneNumbers(params2)
        ['National.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['National.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['National.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['National.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['National.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['National.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['National.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['National.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['National.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeNationalJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['SharedCost.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/SharedCost.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['SharedCost.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['SharedCost.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['SharedCost.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
          >['SharedCost.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryKey
    >
  >({
    queryKey: get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .AvailablePhoneNumbers(params2)
        ['SharedCost.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['SharedCost.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['SharedCost.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['SharedCost.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['SharedCost.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['SharedCost.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['SharedCost.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['SharedCost.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['SharedCost.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeSharedCostJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['TollFree.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/TollFree.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['TollFree.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['TollFree.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['TollFree.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
          >['TollFree.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryKey
    >
  >({
    queryKey: get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .AvailablePhoneNumbers(params2)
        ['TollFree.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['TollFree.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['TollFree.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['TollFree.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['TollFree.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['TollFree.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['TollFree.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['TollFree.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['TollFree.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeTollFreeJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Voip.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/AvailablePhoneNumbers/{CountryCode}/Voip.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Voip.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Voip.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
    >['Voip.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
          >['Voip.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .AvailablePhoneNumbers(params2)
        ['Voip.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Voip.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Voip.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['Voip.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Voip.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Voip.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
        >['Voip.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
              >['Voip.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['AvailablePhoneNumbers']
      >['Voip.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAvailablePhoneNumbersCountryCodeVoipJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidBalanceJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
) {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Balance.json', params] as const
}

export function get20100401AccountsAccountSidBalanceJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidBalanceJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidBalanceJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Balance.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidBalanceJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidBalanceJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidBalanceJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidBalanceJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidBalanceJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Balance.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidBalanceJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidCallsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Calls.json', params, keyArgs] as const
}

export function get20100401AccountsAccountSidCallsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidCallsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidCallsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Calls.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidCallsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidCallsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidCallsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidCallsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidCallsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidCallsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidCallsJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Calls.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidCallsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Calls.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidCallsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidCallsJsonMutationOptions<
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

export function get20100401AccountsAccountSidCallsCallSidEventsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>['Events.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Events.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidCallsCallSidEventsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Events.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Events.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>['Events.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Events.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidCallsCallSidEventsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidCallsCallSidEventsJsonQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Calls(params2)
        ['Events.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidCallsCallSidEventsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Events.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Events.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Events.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidCallsCallSidEventsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Events.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidCallsCallSidEventsJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidCallsCallSidEventsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Events.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Events.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Events.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidCallsCallSidEventsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Events.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidCallsCallSidEventsJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
    >['Notifications.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Notifications.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Notifications.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Notifications.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
    >['Notifications.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Notifications.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Calls(params2)
        ['Notifications.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidCallsCallSidNotificationsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Notifications.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Notifications.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Notifications.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Notifications.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidCallsCallSidNotificationsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Notifications.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Notifications.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Notifications.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Notifications.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidCallsCallSidNotificationsJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
    >['Recordings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
    >['Recordings.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Recordings.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Calls(params2)
        ['Recordings.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidCallsCallSidRecordingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Recordings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Recordings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidCallsCallSidRecordingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Recordings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
      >['Recordings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidCallsCallSidRecordingsJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidCallsCallSidRecordingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Recordings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidRecordingsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Recordings.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidRecordingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Calls(params2)
        ['Recordings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidCallsCallSidRecordingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Recordings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Recordings.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Recordings.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Recordings.json']['post']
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
    getPost20100401AccountsAccountSidCallsCallSidRecordingsJsonMutationOptions<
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

export function get20100401AccountsAccountSidConferencesJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Conferences.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidConferencesJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidConferencesJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidConferencesJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Conferences.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidConferencesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidConferencesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidConferencesJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidConferencesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidConferencesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidConferencesJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
    >['Recordings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Recordings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Recordings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Recordings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
    >['Recordings.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
          >['Recordings.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Conferences(params2)
        ['Recordings.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidConferencesConferenceSidRecordingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Recordings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Recordings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
              >['Recordings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
      >['Recordings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidConferencesConferenceSidRecordingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Recordings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Recordings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
              >['Recordings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
      >['Recordings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidConferencesConferenceSidRecordingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidConnectAppsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/ConnectApps.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidConnectAppsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidConnectAppsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidConnectAppsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['ConnectApps.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidConnectAppsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidConnectAppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidConnectAppsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidConnectAppsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidConnectAppsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['ConnectApps.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidConnectAppsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
    >['DependentPhoneNumbers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Addresses/{AddressSid}/DependentPhoneNumbers.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
        >['DependentPhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
        >['DependentPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
    >['DependentPhoneNumbers.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
          >['DependentPhoneNumbers.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryKey
    >
  >({
    queryKey: get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Addresses(params2)
        ['DependentPhoneNumbers.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
        >['DependentPhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
        >['DependentPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
              >['DependentPhoneNumbers.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
      >['DependentPhoneNumbers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
        >['DependentPhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
        >['DependentPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
              >['DependentPhoneNumbers.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Addresses']
      >['DependentPhoneNumbers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidAddressesAddressSidDependentPhoneNumbersJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['IncomingPhoneNumbers.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidIncomingPhoneNumbersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidIncomingPhoneNumbersJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['IncomingPhoneNumbers.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidIncomingPhoneNumbersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidIncomingPhoneNumbersJsonMutationOptions<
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

export function get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .IncomingPhoneNumbers(params2)
        ['AssignedAddOns.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
              >['AssignedAddOns.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
              >['AssignedAddOns.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .IncomingPhoneNumbers(params2)
        ['AssignedAddOns.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
              >['AssignedAddOns.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
            >['AssignedAddOns.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
            >['AssignedAddOns.json']['post']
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
    getPost20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsJsonMutationOptions<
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

export function get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns']
    >['Extensions.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/{ResourceSid}/AssignedAddOns/{AssignedAddOnSid}/Extensions.json',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns']
        >['Extensions.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns']
        >['Extensions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
      >['AssignedAddOns']
    >['Extensions.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
            >['AssignedAddOns']
          >['Extensions.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .IncomingPhoneNumbers(params2)
        .AssignedAddOns(params3)
        ['Extensions.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns']
        >['Extensions.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns']
        >['Extensions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
                >['AssignedAddOns']
              >['Extensions.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns']
      >['Extensions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns']
        >['Extensions.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
          >['AssignedAddOns']
        >['Extensions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
    >['AssignedAddOns']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
                >['AssignedAddOns']
              >['Extensions.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['IncomingPhoneNumbers']
        >['AssignedAddOns']
      >['Extensions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersResourceSidAssignedAddOnsAssignedAddOnSidExtensionsJsonQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['Local.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Local.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['Local.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Local.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .IncomingPhoneNumbers['Local.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersLocalJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['Local.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['Local.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidIncomingPhoneNumbersLocalJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['Local.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['Local.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Local.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Local.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .IncomingPhoneNumbers['Local.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidIncomingPhoneNumbersLocalJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Local.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['Local.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Local.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Local.json']['post']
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
    getPost20100401AccountsAccountSidIncomingPhoneNumbersLocalJsonMutationOptions<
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

export function get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['Mobile.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Mobile.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['Mobile.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Mobile.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .IncomingPhoneNumbers['Mobile.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersMobileJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['Mobile.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['Mobile.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidIncomingPhoneNumbersMobileJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['Mobile.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['Mobile.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Mobile.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['Mobile.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .IncomingPhoneNumbers['Mobile.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidIncomingPhoneNumbersMobileJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['Mobile.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['Mobile.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Mobile.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['Mobile.json']['post']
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
    getPost20100401AccountsAccountSidIncomingPhoneNumbersMobileJsonMutationOptions<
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

export function get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['TollFree.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/TollFree.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['IncomingPhoneNumbers']['TollFree.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['TollFree.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .IncomingPhoneNumbers['TollFree.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['TollFree.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['TollFree.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['TollFree.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['IncomingPhoneNumbers']['TollFree.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/TollFree.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['IncomingPhoneNumbers']['TollFree.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .IncomingPhoneNumbers['TollFree.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['IncomingPhoneNumbers']['TollFree.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['IncomingPhoneNumbers']['TollFree.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['TollFree.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['IncomingPhoneNumbers']['TollFree.json']['post']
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
    getPost20100401AccountsAccountSidIncomingPhoneNumbersTollFreeJsonMutationOptions<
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

export function get20100401AccountsAccountSidKeysJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Keys.json', params, keyArgs] as const
}

export function get20100401AccountsAccountSidKeysJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidKeysJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidKeysJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Keys.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidKeysJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidKeysJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidKeysJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidKeysJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidKeysJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidKeysJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidKeysJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Keys.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidKeysJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidKeysJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Keys.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidKeysJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Keys.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidKeysJsonMutationOptions<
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

export function get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
    >['Media.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Messages/{MessageSid}/Media.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Media.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Media.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
    >['Media.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
          >['Media.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Messages(params2)
        ['Media.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidMessagesMessageSidMediaJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Media.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Media.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
              >['Media.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
      >['Media.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidMessagesMessageSidMediaJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Media.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Media.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
              >['Media.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
      >['Media.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidMessagesMessageSidMediaJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
    >['Members.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Queues/{QueueSid}/Members.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
        >['Members.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
        >['Members.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
    >['Members.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
          >['Members.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Queues(params2)
        ['Members.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidQueuesQueueSidMembersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
        >['Members.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
        >['Members.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
              >['Members.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
      >['Members.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidQueuesQueueSidMembersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
        >['Members.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
        >['Members.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
              >['Members.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues']
      >['Members.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidQueuesQueueSidMembersJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidMessagesJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Messages.json', params, keyArgs] as const
}

export function get20100401AccountsAccountSidMessagesJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidMessagesJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidMessagesJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Messages.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidMessagesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidMessagesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidMessagesJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidMessagesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidMessagesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidMessagesJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidMessagesJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Messages.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidMessagesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidMessagesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Messages.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidMessagesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidMessagesJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidMessagesMessageSidFeedbackJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Messages/{MessageSid}/Feedback.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidMessagesMessageSidFeedbackJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Feedback.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
          >['Feedback.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Feedback.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Feedback.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidMessagesMessageSidFeedbackJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Messages(params2)
        ['Feedback.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidMessagesMessageSidFeedbackJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
        >['Feedback.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
              >['Feedback.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
            >['Feedback.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Messages']
            >['Feedback.json']['post']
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
    getPost20100401AccountsAccountSidMessagesMessageSidFeedbackJsonMutationOptions<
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

export function get20100401AccountsAccountSidSigningKeysJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SigningKeys.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSigningKeysJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidSigningKeysJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidSigningKeysJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['SigningKeys.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSigningKeysJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidSigningKeysJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSigningKeysJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSigningKeysJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidSigningKeysJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSigningKeysJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSigningKeysJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/SigningKeys.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidSigningKeysJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidSigningKeysJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['SigningKeys.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSigningKeysJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SigningKeys.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidSigningKeysJsonMutationOptions<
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

export function get20100401AccountsAccountSidNotificationsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Notifications.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidNotificationsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidNotificationsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidNotificationsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Notifications.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidNotificationsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidNotificationsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidNotificationsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidNotificationsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidNotificationsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Notifications.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidNotificationsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['OutgoingCallerIds.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidOutgoingCallerIdsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidOutgoingCallerIdsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidOutgoingCallerIdsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidOutgoingCallerIdsJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/OutgoingCallerIds.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidOutgoingCallerIdsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidOutgoingCallerIdsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['OutgoingCallerIds.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidOutgoingCallerIdsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['OutgoingCallerIds.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['OutgoingCallerIds.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidOutgoingCallerIdsJsonMutationOptions<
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

export function get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
    >['Participants.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
    >['Participants.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
          >['Participants.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Conferences(params2)
        ['Participants.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidConferencesConferenceSidParticipantsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
              >['Participants.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
      >['Participants.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidConferencesConferenceSidParticipantsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
              >['Participants.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
      >['Participants.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Conferences/{ConferenceSid}/Participants.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
          >['Participants.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Conferences(params2)
        ['Participants.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidConferencesConferenceSidParticipantsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
        >['Participants.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
              >['Participants.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Participants.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Conferences']
            >['Participants.json']['post']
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
    getPost20100401AccountsAccountSidConferencesConferenceSidParticipantsJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidCallsCallSidPaymentsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Payments.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidPaymentsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Payments.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Payments.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Payments.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Payments.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidPaymentsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Calls(params2)
        ['Payments.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidCallsCallSidPaymentsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Payments.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Payments.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Payments.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Payments.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidCallsCallSidPaymentsJsonMutationOptions<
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

export function get20100401AccountsAccountSidQueuesJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Queues.json', params, keyArgs] as const
}

export function get20100401AccountsAccountSidQueuesJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidQueuesJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidQueuesJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Queues.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidQueuesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidQueuesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidQueuesJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidQueuesJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidQueuesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidQueuesJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidQueuesJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Queues.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidQueuesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidQueuesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Queues.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidQueuesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Queues.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidQueuesJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidCallsCallSidTranscriptionsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Transcriptions.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidTranscriptionsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Transcriptions.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Transcriptions.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Transcriptions.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Transcriptions.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidTranscriptionsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Calls(params2)
        ['Transcriptions.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidCallsCallSidTranscriptionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Transcriptions.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Transcriptions.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Transcriptions.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Transcriptions.json']['post']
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
    getPost20100401AccountsAccountSidCallsCallSidTranscriptionsJsonMutationOptions<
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

export function get20100401AccountsAccountSidRecordingsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidRecordingsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidRecordingsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidRecordingsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Recordings.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidRecordingsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidRecordingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidRecordingsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidRecordingsJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidRecordingsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidRecordingsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
    >['AddOnResults.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
    >['AddOnResults.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Recordings(params2)
        ['AddOnResults.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
              >['AddOnResults.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
              >['AddOnResults.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults/{AddOnResultSid}/Payloads.json',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults']
          >['Payloads.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Recordings(params2)
        .AddOnResults(params3)
        ['Payloads.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
                >['AddOnResults']
              >['Payloads.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults']
      >['Payloads.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
                >['AddOnResults']
              >['Payloads.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults']
      >['Payloads.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsJsonQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads']
  >[0],
) {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings/{ReferenceSid}/AddOnResults/{AddOnResultSid}/Payloads/{PayloadSid}/Data.json',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults']
          >['Payloads']
        >['Data.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults']
          >['Payloads']
        >['Data.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['AddOnResults']
      >['Payloads']
    >['Data.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
              >['AddOnResults']
            >['Payloads']
          >['Data.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Recordings(params2)
        .AddOnResults(params3)
        .Payloads(params4)
        ['Data.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults']
          >['Payloads']
        >['Data.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults']
          >['Payloads']
        >['Data.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
                  >['AddOnResults']
                >['Payloads']
              >['Data.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads']
      >['Data.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults']
          >['Payloads']
        >['Data.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
            >['AddOnResults']
          >['Payloads']
        >['Data.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>['AddOnResults']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['AddOnResults']
    >['Payloads']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
                  >['AddOnResults']
                >['Payloads']
              >['Data.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['AddOnResults']
        >['Payloads']
      >['Data.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidRecordingsReferenceSidAddOnResultsAddOnResultSidPayloadsPayloadSidDataJsonQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
    >['Transcriptions.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Recordings/{RecordingSid}/Transcriptions.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['Transcriptions.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
    >['Transcriptions.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
          >['Transcriptions.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Recordings(params2)
        ['Transcriptions.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['Transcriptions.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
              >['Transcriptions.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['Transcriptions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['Transcriptions.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
        >['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
              >['Transcriptions.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Recordings']
      >['Transcriptions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidRecordingsRecordingSidTranscriptionsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSMSShortCodesJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SMS/ShortCodes.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSMSShortCodesJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidSMSShortCodesJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidSMSShortCodesJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SMS['ShortCodes.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSMSShortCodesJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidSMSShortCodesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSMSShortCodesJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSMSShortCodesJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidSMSShortCodesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SMS']['ShortCodes.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSMSShortCodesJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Calls']['CredentialListMappings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/CredentialListMappings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Calls']['CredentialListMappings.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['CredentialListMappings.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.Domains(params2)
        .Auth.Calls['CredentialListMappings.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Calls']['CredentialListMappings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Calls']['CredentialListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Calls']['CredentialListMappings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Calls']['CredentialListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/CredentialListMappings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['CredentialListMappings.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.Domains(params2)
        .Auth.Calls['CredentialListMappings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['CredentialListMappings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Calls']['CredentialListMappings.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['CredentialListMappings.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['CredentialListMappings.json']['post']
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
    getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsCredentialListMappingsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/IpAccessControlListMappings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.Domains(params2)
        .Auth.Calls['IpAccessControlListMappings.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Calls']['IpAccessControlListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Calls/IpAccessControlListMappings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.Domains(params2)
        .Auth.Calls['IpAccessControlListMappings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Calls']['IpAccessControlListMappings.json']['post']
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
    getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthCallsIpAccessControlListMappingsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Registrations']['CredentialListMappings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Registrations/CredentialListMappings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['Auth']['Registrations']['CredentialListMappings.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Registrations']['CredentialListMappings.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.Domains(params2)
        .Auth.Registrations['CredentialListMappings.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Registrations']['CredentialListMappings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Registrations']['CredentialListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Registrations']['CredentialListMappings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['Auth']['Registrations']['CredentialListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/Auth/Registrations/CredentialListMappings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['Auth']['Registrations']['CredentialListMappings.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.Domains(params2)
        .Auth.Registrations['CredentialListMappings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['Auth']['Registrations']['CredentialListMappings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['Auth']['Registrations']['CredentialListMappings.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Registrations']['CredentialListMappings.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['Auth']['Registrations']['CredentialListMappings.json']['post']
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
    getPost20100401AccountsAccountSidSIPDomainsDomainSidAuthRegistrationsCredentialListMappingsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
    >['Credentials.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
    >['Credentials.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
          >['Credentials.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.CredentialLists(params2)
        ['Credentials.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
              >['Credentials.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
      >['Credentials.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
              >['Credentials.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
      >['Credentials.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists/{CredentialListSid}/Credentials.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
          >['Credentials.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.CredentialLists(params2)
        ['Credentials.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
        >['Credentials.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
              >['Credentials.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
            >['Credentials.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists']
            >['Credentials.json']['post']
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
    getPost20100401AccountsAccountSidSIPCredentialListsCredentialListSidCredentialsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPCredentialListsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPCredentialListsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['CredentialLists.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidSIPCredentialListsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidSIPCredentialListsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP['CredentialLists.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSIPCredentialListsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['SIP']['CredentialLists.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidSIPCredentialListsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSIPCredentialListsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSIPCredentialListsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['SIP']['CredentialLists.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidSIPCredentialListsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSIPCredentialListsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPCredentialListsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/CredentialLists.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPCredentialListsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['CredentialLists.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidSIPCredentialListsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP['CredentialLists.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSIPCredentialListsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['CredentialLists.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['SIP']['CredentialLists.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['CredentialLists.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['CredentialLists.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidSIPCredentialListsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['CredentialListMappings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/CredentialListMappings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['CredentialListMappings.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['CredentialListMappings.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryKey
    >
  >({
    queryKey: get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.Domains(params2)
        ['CredentialListMappings.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['CredentialListMappings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['CredentialListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['CredentialListMappings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['CredentialListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/CredentialListMappings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['CredentialListMappings.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.Domains(params2)
        ['CredentialListMappings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['CredentialListMappings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['CredentialListMappings.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['CredentialListMappings.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['CredentialListMappings.json']['post']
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
    getPost20100401AccountsAccountSidSIPDomainsDomainSidCredentialListMappingsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPDomainsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidSIPDomainsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidSIPDomainsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP['Domains.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSIPDomainsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidSIPDomainsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSIPDomainsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidSIPDomainsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/SIP/Domains.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidSIPDomainsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP['Domains.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSIPDomainsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidSIPDomainsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['IpAccessControlLists.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP['IpAccessControlLists.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSIPIpAccessControlListsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['SIP']['IpAccessControlLists.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['SIP']['IpAccessControlLists.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSIPIpAccessControlListsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['SIP']['IpAccessControlLists.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['SIP']['IpAccessControlLists.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSIPIpAccessControlListsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPIpAccessControlListsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPIpAccessControlListsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['SIP']['IpAccessControlLists.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidSIPIpAccessControlListsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP['IpAccessControlLists.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSIPIpAccessControlListsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['SIP']['IpAccessControlLists.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['SIP']['IpAccessControlLists.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['IpAccessControlLists.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2010-04-01']['Accounts']
            >['SIP']['IpAccessControlLists.json']['post']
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
    getPost20100401AccountsAccountSidSIPIpAccessControlListsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['IpAccessControlListMappings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/IpAccessControlListMappings.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
    >['IpAccessControlListMappings.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['IpAccessControlListMappings.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.Domains(params2)
        ['IpAccessControlListMappings.json'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['IpAccessControlListMappings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['IpAccessControlListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['IpAccessControlListMappings.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
      >['IpAccessControlListMappings.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/Domains/{DomainSid}/IpAccessControlListMappings.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
          >['IpAccessControlListMappings.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.Domains(params2)
        ['IpAccessControlListMappings.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
        >['IpAccessControlListMappings.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
              >['IpAccessControlListMappings.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['IpAccessControlListMappings.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['Domains']
            >['IpAccessControlListMappings.json']['post']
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
    getPost20100401AccountsAccountSidSIPDomainsDomainSidIpAccessControlListMappingsJsonMutationOptions<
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

export function get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
    >['IpAddresses.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses.json',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
    >['IpAddresses.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
          >['IpAddresses.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryKey
    >
  >({
    queryKey:
      get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.IpAccessControlLists(params2)
        ['IpAddresses.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
              >['IpAddresses.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
      >['IpAddresses.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
              >['IpAddresses.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
      >['IpAddresses.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/SIP/IpAccessControlLists/{IpAccessControlListSid}/IpAddresses.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
          >['IpAddresses.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .SIP.IpAccessControlLists(params2)
        ['IpAddresses.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
        >['IpAddresses.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
              >['IpAddresses.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
            >['IpAddresses.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['SIP']['IpAccessControlLists']
            >['IpAddresses.json']['post']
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
    getPost20100401AccountsAccountSidSIPIpAccessControlListsIpAccessControlListSidIpAddressesJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidCallsCallSidSiprecJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Siprec.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidSiprecJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Siprec.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Siprec.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Siprec.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Siprec.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidSiprecJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Calls(params2)
        ['Siprec.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidCallsCallSidSiprecJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Siprec.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Siprec.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Siprec.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Siprec.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidCallsCallSidSiprecJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidCallsCallSidStreamsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/Streams.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidStreamsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Streams.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['Streams.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Streams.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Streams.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidStreamsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Calls(params2)
        ['Streams.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidCallsCallSidStreamsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['Streams.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['Streams.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Streams.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['Streams.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidCallsCallSidStreamsJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidTokensJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Tokens.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidTokensJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidTokensJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Tokens.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidTokensJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Tokens.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidTokensJsonMutationOptions<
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

export function get20100401AccountsAccountSidTranscriptionsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Transcriptions.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidTranscriptionsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidTranscriptionsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidTranscriptionsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        ['Transcriptions.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidTranscriptionsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidTranscriptionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidTranscriptionsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidTranscriptionsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidTranscriptionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Transcriptions.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidTranscriptionsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidUsageRecordsJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidUsageRecordsJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage['Records.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidUsageRecordsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidUsageRecordsJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['AllTime.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/AllTime.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['AllTime.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['AllTime.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['AllTime.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['Usage']['Records']['AllTime.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage.Records['AllTime.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidUsageRecordsAllTimeJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['AllTime.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['AllTime.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['AllTime.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['AllTime.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidUsageRecordsAllTimeJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['AllTime.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['AllTime.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['AllTime.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['AllTime.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsAllTimeJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsDailyJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Daily.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Daily.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsDailyJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Daily.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Daily.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Daily.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['Usage']['Records']['Daily.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidUsageRecordsDailyJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidUsageRecordsDailyJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage.Records['Daily.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidUsageRecordsDailyJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Daily.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Daily.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['Daily.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsDailyJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Daily.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsDailyJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidUsageRecordsDailyJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Daily.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Daily.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['Daily.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsDailyJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Daily.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsDailyJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['LastMonth.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/LastMonth.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['LastMonth.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['LastMonth.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['LastMonth.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['Usage']['Records']['LastMonth.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage.Records['LastMonth.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidUsageRecordsLastMonthJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['LastMonth.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['LastMonth.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['LastMonth.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['LastMonth.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidUsageRecordsLastMonthJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['LastMonth.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['LastMonth.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['LastMonth.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['LastMonth.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsLastMonthJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Monthly.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Monthly.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Monthly.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Monthly.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Monthly.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['Usage']['Records']['Monthly.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage.Records['Monthly.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidUsageRecordsMonthlyJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Monthly.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Monthly.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['Monthly.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Monthly.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidUsageRecordsMonthlyJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Monthly.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Monthly.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['Monthly.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Monthly.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsMonthlyJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['ThisMonth.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/ThisMonth.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['ThisMonth.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['ThisMonth.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['ThisMonth.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['Usage']['Records']['ThisMonth.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage.Records['ThisMonth.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidUsageRecordsThisMonthJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['ThisMonth.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['ThisMonth.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['ThisMonth.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['ThisMonth.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidUsageRecordsThisMonthJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['ThisMonth.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['ThisMonth.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['ThisMonth.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['ThisMonth.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsThisMonthJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsTodayJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Today.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Today.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsTodayJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Today.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Today.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Today.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['Usage']['Records']['Today.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidUsageRecordsTodayJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidUsageRecordsTodayJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage.Records['Today.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidUsageRecordsTodayJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Today.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Today.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['Today.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsTodayJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Today.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsTodayJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidUsageRecordsTodayJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Today.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Today.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['Today.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsTodayJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Today.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsTodayJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Yearly.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Yearly.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yearly.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yearly.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Records']['Yearly.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['Usage']['Records']['Yearly.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage.Records['Yearly.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidUsageRecordsYearlyJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yearly.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yearly.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['Yearly.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Yearly.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidUsageRecordsYearlyJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yearly.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yearly.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['Yearly.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Yearly.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsYearlyJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['Yesterday.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Records/Yesterday.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yesterday.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yesterday.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['2010-04-01']['Accounts']
    >['Usage']['Records']['Yesterday.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2010-04-01']['Accounts']
          >['Usage']['Records']['Yesterday.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage.Records['Yesterday.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidUsageRecordsYesterdayJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yesterday.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yesterday.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['Yesterday.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Yesterday.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidUsageRecordsYesterdayJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yesterday.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2010-04-01']['Accounts']
        >['Usage']['Records']['Yesterday.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Records']['Yesterday.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2010-04-01']['Accounts']
      >['Usage']['Records']['Yesterday.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidUsageRecordsYesterdayJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20100401AccountsAccountSidUsageTriggersJsonQueryKey(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Usage/Triggers.json',
    params,
    keyArgs,
  ] as const
}

export function get20100401AccountsAccountSidUsageTriggersJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20100401AccountsAccountSidUsageTriggersJsonQueryKey>
  >({
    queryKey: get20100401AccountsAccountSidUsageTriggersJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage['Triggers.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20100401AccountsAccountSidUsageTriggersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageTriggersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20100401AccountsAccountSidUsageTriggersJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20100401AccountsAccountSidUsageTriggersJson<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20100401AccountsAccountSidUsageTriggersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20100401AccountsAccountSidUsageTriggersJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20100401AccountsAccountSidUsageTriggersJsonMutationKey() {
  return ['2010-04-01', '/2010-04-01/Accounts/{AccountSid}/Usage/Triggers.json', 'POST'] as const
}

export function getPost20100401AccountsAccountSidUsageTriggersJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidUsageTriggersJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Usage['Triggers.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidUsageTriggersJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2010-04-01']['Accounts']
              >['Usage']['Triggers.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Usage']['Triggers.json']['post']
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
  const mutationDefaults = getPost20100401AccountsAccountSidUsageTriggersJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessages.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['UserDefinedMessages.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['UserDefinedMessages.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['UserDefinedMessages.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['UserDefinedMessages.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Calls(params2)
        ['UserDefinedMessages.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['UserDefinedMessages.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['UserDefinedMessages.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['UserDefinedMessages.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['UserDefinedMessages.json']['post']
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
    getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessagesJsonMutationOptions<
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

export function getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJsonMutationKey() {
  return [
    '2010-04-01',
    '/2010-04-01/Accounts/{AccountSid}/Calls/{CallSid}/UserDefinedMessageSubscriptions.json',
    'POST',
  ] as const
}

export function getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['UserDefinedMessageSubscriptions.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
          >['UserDefinedMessageSubscriptions.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['UserDefinedMessageSubscriptions.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['UserDefinedMessageSubscriptions.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2010-04-01']
        .Accounts(params)
        .Calls(params2)
        ['UserDefinedMessageSubscriptions.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
        >['UserDefinedMessageSubscriptions.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2010-04-01']['Accounts']>[0],
  params2: Parameters<ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
              >['UserDefinedMessageSubscriptions.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['UserDefinedMessageSubscriptions.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2010-04-01']['Accounts']>['Calls']
            >['UserDefinedMessageSubscriptions.json']['post']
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
    getPost20100401AccountsAccountSidCallsCallSidUserDefinedMessageSubscriptionsJsonMutationOptions<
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
