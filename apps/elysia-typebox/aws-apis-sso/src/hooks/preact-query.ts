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

export function getAssignmentKey() {
  return ['assignment'] as const
}

export function getFederationKey() {
  return ['federation'] as const
}

export function getLogoutXAmzSsoBearerTokenKey() {
  return ['logout#x-amz-sso_bearer_token'] as const
}

export function getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryKey(
  options: Parameters<
    (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'federation',
    '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
    keyArgs,
  ] as const
}

export function getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryKey>
  >({
    queryKey: getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.federation[
        'credentials#role_name&account_id&x-amz-sso_bearer_token'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryKey(
  options: Parameters<
    (typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assignment', '/assignment/roles#x-amz-sso_bearer_token&account_id', keyArgs] as const
}

export function getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryKey>
  >({
    queryKey: getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assignment[
        'roles#x-amz-sso_bearer_token&account_id'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssignmentRolesXAmzSsoBearerTokenAccountId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssignmentRolesXAmzSsoBearerTokenAccountId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssignmentAccountsXAmzSsoBearerTokenQueryKey(
  options: Parameters<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assignment', '/assignment/accounts#x-amz-sso_bearer_token', keyArgs] as const
}

export function getAssignmentAccountsXAmzSsoBearerTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssignmentAccountsXAmzSsoBearerTokenQueryKey>
  >({
    queryKey: getAssignmentAccountsXAmzSsoBearerTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assignment['accounts#x-amz-sso_bearer_token'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssignmentAccountsXAmzSsoBearerToken<
  TData = Extract<
    Awaited<ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssignmentAccountsXAmzSsoBearerTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAssignmentAccountsXAmzSsoBearerTokenQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssignmentAccountsXAmzSsoBearerToken<
  TData = Extract<
    Awaited<ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssignmentAccountsXAmzSsoBearerTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAssignmentAccountsXAmzSsoBearerTokenQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLogoutXAmzSsoBearerTokenMutationKey() {
  return ['logout#x-amz-sso_bearer_token', '/logout#x-amz-sso_bearer_token', 'POST'] as const
}

export function getPostLogoutXAmzSsoBearerTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['logout#x-amz-sso_bearer_token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['logout#x-amz-sso_bearer_token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['logout#x-amz-sso_bearer_token']['post']>[0]
      options: Parameters<(typeof client)['logout#x-amz-sso_bearer_token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogoutXAmzSsoBearerTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['logout#x-amz-sso_bearer_token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogoutXAmzSsoBearerToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['logout#x-amz-sso_bearer_token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['logout#x-amz-sso_bearer_token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['logout#x-amz-sso_bearer_token']['post']>[0]
          options: Parameters<(typeof client)['logout#x-amz-sso_bearer_token']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLogoutXAmzSsoBearerTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
