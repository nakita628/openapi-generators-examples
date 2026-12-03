import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryOptions(
  options: Parameters<
    (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
  >[0],
) {
  return {
    queryKey: getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.federation[
        'credentials#role_name&account_id&x-amz-sso_bearer_token'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.federation)['credentials#role_name&account_id&x-amz-sso_bearer_token']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getFederationCredentialsRoleNameAccountIdXAmzSsoBearerTokenQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.federation[
          'credentials#role_name&account_id&x-amz-sso_bearer_token'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryOptions(
  options: Parameters<
    (typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']
  >[0],
) {
  return {
    queryKey: getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.assignment[
        'roles#x-amz-sso_bearer_token&account_id'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.assignment)['roles#x-amz-sso_bearer_token&account_id']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAssignmentRolesXAmzSsoBearerTokenAccountIdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.assignment[
          'roles#x-amz-sso_bearer_token&account_id'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getAssignmentAccountsXAmzSsoBearerTokenQueryOptions(
  options: Parameters<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>[0],
) {
  return {
    queryKey: getAssignmentAccountsXAmzSsoBearerTokenQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.assignment['accounts#x-amz-sso_bearer_token'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.assignment)['accounts#x-amz-sso_bearer_token']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAssignmentAccountsXAmzSsoBearerTokenQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAssignmentAccountsXAmzSsoBearerTokenQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.assignment['accounts#x-amz-sso_bearer_token'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
