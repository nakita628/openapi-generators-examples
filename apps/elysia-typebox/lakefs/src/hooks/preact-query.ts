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

export function getAuthKey() {
  return ['auth'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getHealthcheckKey() {
  return ['healthcheck'] as const
}

export function getRepositoriesKey() {
  return ['repositories'] as const
}

export function getSetupCommPrefsKey() {
  return ['setup_comm_prefs'] as const
}

export function getSetupLakefsKey() {
  return ['setup_lakefs'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getStsKey() {
  return ['sts'] as const
}

export function getUsageReportKey() {
  return ['usage-report'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getPostSetupCommPrefsMutationKey() {
  return ['setup_comm_prefs', '/setup_comm_prefs', 'POST'] as const
}

export function getPostSetupCommPrefsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup_comm_prefs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setup_comm_prefs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setup_comm_prefs.post>[0]
      options?: Parameters<typeof client.setup_comm_prefs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupCommPrefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup_comm_prefs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupCommPrefs<
  TError = Exclude<Awaited<ReturnType<typeof client.setup_comm_prefs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.setup_comm_prefs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.setup_comm_prefs.post>[0]
          options?: Parameters<typeof client.setup_comm_prefs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSetupCommPrefsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupLakefsQueryKey() {
  return ['setup_lakefs', '/setup_lakefs'] as const
}

export function getSetupLakefsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup_lakefs.get>>['error'], null>,
>(options?: Parameters<typeof client.setup_lakefs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSetupLakefsQueryKey>
  >({
    queryKey: getSetupLakefsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.setup_lakefs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSetupLakefs<
  TData = Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup_lakefs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSetupLakefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup_lakefs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSetupLakefsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSetupLakefs<
  TData = Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup_lakefs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSetupLakefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup_lakefs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSetupLakefsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSetupLakefsMutationKey() {
  return ['setup_lakefs', '/setup_lakefs', 'POST'] as const
}

export function getPostSetupLakefsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup_lakefs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setup_lakefs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setup_lakefs.post>[0]
      options?: Parameters<typeof client.setup_lakefs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupLakefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup_lakefs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupLakefs<
  TError = Exclude<Awaited<ReturnType<typeof client.setup_lakefs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.setup_lakefs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.setup_lakefs.post>[0]
          options?: Parameters<typeof client.setup_lakefs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSetupLakefsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthLoginMutationKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function getPostAuthLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.login.post>[0]
      options?: Parameters<typeof client.auth.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.login.post>[0]
          options?: Parameters<typeof client.auth.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthExternalPrincipalLoginMutationKey() {
  return ['auth', '/auth/external/principal/login', 'POST'] as const
}

export function getPostAuthExternalPrincipalLoginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.external.principal.login.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.external.principal.login.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.auth.external.principal.login.post>[0]
      options?: Parameters<typeof client.auth.external.principal.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthExternalPrincipalLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.external.principal.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthExternalPrincipalLogin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.external.principal.login.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.external.principal.login.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.external.principal.login.post>[0]
          options?: Parameters<typeof client.auth.external.principal.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthExternalPrincipalLoginMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStsLoginMutationKey() {
  return ['sts', '/sts/login', 'POST'] as const
}

export function getPostStsLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sts.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sts.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sts.login.post>[0]
      options?: Parameters<typeof client.sts.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStsLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sts.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStsLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.sts.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sts.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sts.login.post>[0]
          options?: Parameters<typeof client.sts.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStsLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthUsersQueryKey(options?: Parameters<typeof client.auth.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users', keyArgs] as const
}

export function getAuthUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.users.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthUsersQueryKey>
  >({
    queryKey: getAuthUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthUsers<
  TData = Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthUsers<
  TData = Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthUsersMutationKey() {
  return ['auth', '/auth/users', 'POST'] as const
}

export function getPostAuthUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.users.post>[0]
      options?: Parameters<typeof client.auth.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.users.post>[0]
          options?: Parameters<typeof client.auth.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthUsersUserIdQueryKey(params: Parameters<typeof client.auth.users>[0]) {
  return ['auth', '/auth/users/{userId}', params] as const
}

export function getAuthUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<ReturnType<typeof client.auth.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdQueryKey>
  >({
    queryKey: getAuthUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAuthUsersUserIdMutationKey() {
  return ['auth', '/auth/users/{userId}', 'DELETE'] as const
}

export function getDeleteAuthUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.auth.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthGroupsQueryKey(options?: Parameters<typeof client.auth.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/groups', keyArgs] as const
}

export function getAuthGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthGroupsQueryKey>
  >({
    queryKey: getAuthGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthGroups<
  TData = Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthGroups<
  TData = Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthGroupsMutationKey() {
  return ['auth', '/auth/groups', 'POST'] as const
}

export function getPostAuthGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.groups.post>[0]
      options?: Parameters<typeof client.auth.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.groups.post>[0]
          options?: Parameters<typeof client.auth.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthGroupsGroupIdQueryKey(params: Parameters<typeof client.auth.groups>[0]) {
  return ['auth', '/auth/groups/{groupId}', params] as const
}

export function getAuthGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: Parameters<ReturnType<typeof client.auth.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthGroupsGroupIdQueryKey>
  >({
    queryKey: getAuthGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAuthGroupsGroupIdMutationKey() {
  return ['auth', '/auth/groups/{groupId}', 'DELETE'] as const
}

export function getDeleteAuthGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.auth.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthPoliciesQueryKey(options?: Parameters<typeof client.auth.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/policies', keyArgs] as const
}

export function getAuthPoliciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.policies.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthPoliciesQueryKey>
  >({
    queryKey: getAuthPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthPoliciesMutationKey() {
  return ['auth', '/auth/policies', 'POST'] as const
}

export function getPostAuthPoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.policies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.policies.post>[0]
      options?: Parameters<typeof client.auth.policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.policies.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.policies.post>[0]
          options?: Parameters<typeof client.auth.policies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthPoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthPoliciesPolicyIdQueryKey(
  params: Parameters<typeof client.auth.policies>[0],
) {
  return ['auth', '/auth/policies/{policyId}', params] as const
}

export function getAuthPoliciesPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.policies>[0],
  options?: Parameters<ReturnType<typeof client.auth.policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthPoliciesPolicyIdQueryKey>
  >({
    queryKey: getAuthPoliciesPolicyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthPoliciesPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.policies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthPoliciesPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthPoliciesPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthPoliciesPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.policies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthPoliciesPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthPoliciesPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAuthPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/policies/{policyId}', 'PUT'] as const
}

export function getPutAuthPoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.policies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.policies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.auth.policies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthPoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.policies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthPoliciesPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.policies>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.policies>['put']>[0]
          options?: Parameters<ReturnType<typeof client.auth.policies>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuthPoliciesPolicyIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/policies/{policyId}', 'DELETE'] as const
}

export function getDeleteAuthPoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthPoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.policies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthPoliciesPolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.policies>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.policies>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.auth.policies>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthPoliciesPolicyIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthGroupsGroupIdMembersQueryKey(
  params: Parameters<typeof client.auth.groups>[0],
  options?: Parameters<ReturnType<typeof client.auth.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/groups/{groupId}/members', params, keyArgs] as const
}

export function getAuthGroupsGroupIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: Parameters<ReturnType<typeof client.auth.groups>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthGroupsGroupIdMembersQueryKey>
  >({
    queryKey: getAuthGroupsGroupIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .groups(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthGroupsGroupIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthGroupsGroupIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.groups>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthGroupsGroupIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthGroupsGroupIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthGroupsGroupIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.groups>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthGroupsGroupIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAuthGroupsGroupIdMembersUserIdMutationKey() {
  return ['auth', '/auth/groups/{groupId}/members/{userId}', 'PUT'] as const
}

export function getPutAuthGroupsGroupIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthGroupsGroupIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.groups(params).members(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthGroupsGroupIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']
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
  const mutationDefaults = getPutAuthGroupsGroupIdMembersUserIdMutationOptions<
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

export function getDeleteAuthGroupsGroupIdMembersUserIdMutationKey() {
  return ['auth', '/auth/groups/{groupId}/members/{userId}', 'DELETE'] as const
}

export function getDeleteAuthGroupsGroupIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthGroupsGroupIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth
        .groups(params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthGroupsGroupIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.auth.groups>['members']>['delete']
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
  const mutationDefaults = getDeleteAuthGroupsGroupIdMembersUserIdMutationOptions<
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

export function getAuthUsersUserIdCredentialsQueryKey(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/credentials', params, keyArgs] as const
}

export function getAuthUsersUserIdCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdCredentialsQueryKey>
  >({
    queryKey: getAuthUsersUserIdCredentialsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .users(params)
        .credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthUsersUserIdCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthUsersUserIdCredentialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserIdCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthUsersUserIdCredentialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAuthUsersUserIdCredentialsMutationKey() {
  return ['auth', '/auth/users/{userId}/credentials', 'POST'] as const
}

export function getPostAuthUsersUserIdCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.users>['credentials']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthUsersUserIdCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.users(params).credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthUsersUserIdCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.users>['credentials']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthUsersUserIdCredentialsMutationOptions<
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

export function getAuthUsersUserIdCredentialsAccessKeyIdQueryKey(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['credentials']>[0],
) {
  return ['auth', '/auth/users/{userId}/credentials/{accessKeyId}', params, params2] as const
}

export function getAuthUsersUserIdCredentialsAccessKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['credentials']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdCredentialsAccessKeyIdQueryKey>
  >({
    queryKey: getAuthUsersUserIdCredentialsAccessKeyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .users(params)
        .credentials(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthUsersUserIdCredentialsAccessKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['credentials']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdCredentialsAccessKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthUsersUserIdCredentialsAccessKeyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserIdCredentialsAccessKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['credentials']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdCredentialsAccessKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthUsersUserIdCredentialsAccessKeyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAuthUsersUserIdCredentialsAccessKeyIdMutationKey() {
  return ['auth', '/auth/users/{userId}/credentials/{accessKeyId}', 'DELETE'] as const
}

export function getDeleteAuthUsersUserIdCredentialsAccessKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['credentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthUsersUserIdCredentialsAccessKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth
        .users(params)
        .credentials(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthUsersUserIdCredentialsAccessKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['credentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.auth.users>['credentials']>['delete']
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
  const mutationDefaults = getDeleteAuthUsersUserIdCredentialsAccessKeyIdMutationOptions<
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

export function getAuthUsersUserIdGroupsQueryKey(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<ReturnType<typeof client.auth.users>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/groups', params, keyArgs] as const
}

export function getAuthUsersUserIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<ReturnType<typeof client.auth.users>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdGroupsQueryKey>
  >({
    queryKey: getAuthUsersUserIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .users(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthUsersUserIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.users>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthUsersUserIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.users>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthUsersUserIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuthUsersUserIdPoliciesQueryKey(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<ReturnType<typeof client.auth.users>['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/policies', params, keyArgs] as const
}

export function getAuthUsersUserIdPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<ReturnType<typeof client.auth.users>['policies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdPoliciesQueryKey>
  >({
    queryKey: getAuthUsersUserIdPoliciesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .users(params)
        .policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthUsersUserIdPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.users>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthUsersUserIdPoliciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserIdPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.users>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthUsersUserIdPoliciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAuthUsersUserIdPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/users/{userId}/policies/{policyId}', 'PUT'] as const
}

export function getPutAuthUsersUserIdPoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['policies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthUsersUserIdPoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.users(params).policies(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthUsersUserIdPoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']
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
  const mutationDefaults = getPutAuthUsersUserIdPoliciesPolicyIdMutationOptions<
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

export function getDeleteAuthUsersUserIdPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/users/{userId}/policies/{policyId}', 'DELETE'] as const
}

export function getDeleteAuthUsersUserIdPoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['policies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthUsersUserIdPoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth
        .users(params)
        .policies(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthUsersUserIdPoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.users>[0],
  params2: Parameters<ReturnType<typeof client.auth.users>['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.auth.users>['policies']>['delete']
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
  const mutationDefaults = getDeleteAuthUsersUserIdPoliciesPolicyIdMutationOptions<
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

export function getPostAuthUsersUserIdExternalPrincipalsMutationKey() {
  return ['auth', '/auth/users/{userId}/external/principals', 'POST'] as const
}

export function getPostAuthUsersUserIdExternalPrincipalsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.users>['external']['principals']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.auth.users>['external']['principals']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthUsersUserIdExternalPrincipalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth
        .users(params)
        .external.principals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthUsersUserIdExternalPrincipals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.auth.users>['external']['principals']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.auth.users>['external']['principals']['post']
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
  const mutationDefaults = getPostAuthUsersUserIdExternalPrincipalsMutationOptions<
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

export function getDeleteAuthUsersUserIdExternalPrincipalsMutationKey() {
  return ['auth', '/auth/users/{userId}/external/principals', 'DELETE'] as const
}

export function getDeleteAuthUsersUserIdExternalPrincipalsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.users>['external']['principals']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.auth.users>['external']['principals']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthUsersUserIdExternalPrincipalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth
        .users(params)
        .external.principals.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthUsersUserIdExternalPrincipals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.auth.users>['external']['principals']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.auth.users>['external']['principals']['delete']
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
  const mutationDefaults = getDeleteAuthUsersUserIdExternalPrincipalsMutationOptions<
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

export function getAuthUsersUserIdExternalPrincipalsLsQueryKey(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<
    ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/external/principals/ls', params, keyArgs] as const
}

export function getAuthUsersUserIdExternalPrincipalsLsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: Parameters<
    ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthUsersUserIdExternalPrincipalsLsQueryKey>
  >({
    queryKey: getAuthUsersUserIdExternalPrincipalsLsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .users(params)
        .external.principals.ls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthUsersUserIdExternalPrincipalsLs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdExternalPrincipalsLsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthUsersUserIdExternalPrincipalsLsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthUsersUserIdExternalPrincipalsLs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthUsersUserIdExternalPrincipalsLsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthUsersUserIdExternalPrincipalsLsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuthExternalPrincipalsQueryKey() {
  return ['auth', '/auth/external/principals'] as const
}

export function getAuthExternalPrincipalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.external.principals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.external.principals.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.external.principals.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.external.principals.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthExternalPrincipalsQueryKey>
  >({
    queryKey: getAuthExternalPrincipalsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.external.principals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthExternalPrincipals<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.external.principals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.external.principals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.external.principals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthExternalPrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.external.principals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthExternalPrincipalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthExternalPrincipals<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.external.principals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.external.principals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.external.principals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthExternalPrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.external.principals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthExternalPrincipalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuthGroupsGroupIdPoliciesQueryKey(
  params: Parameters<typeof client.auth.groups>[0],
  options?: Parameters<ReturnType<typeof client.auth.groups>['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/groups/{groupId}/policies', params, keyArgs] as const
}

export function getAuthGroupsGroupIdPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: Parameters<ReturnType<typeof client.auth.groups>['policies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthGroupsGroupIdPoliciesQueryKey>
  >({
    queryKey: getAuthGroupsGroupIdPoliciesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth
        .groups(params)
        .policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthGroupsGroupIdPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthGroupsGroupIdPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.groups>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthGroupsGroupIdPoliciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthGroupsGroupIdPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthGroupsGroupIdPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.groups>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthGroupsGroupIdPoliciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAuthGroupsGroupIdPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/groups/{groupId}/policies/{policyId}', 'PUT'] as const
}

export function getPutAuthGroupsGroupIdPoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['policies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthGroupsGroupIdPoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.groups(params).policies(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthGroupsGroupIdPoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']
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
  const mutationDefaults = getPutAuthGroupsGroupIdPoliciesPolicyIdMutationOptions<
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

export function getDeleteAuthGroupsGroupIdPoliciesPolicyIdMutationKey() {
  return ['auth', '/auth/groups/{groupId}/policies/{policyId}', 'DELETE'] as const
}

export function getDeleteAuthGroupsGroupIdPoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['policies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthGroupsGroupIdPoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth
        .groups(params)
        .policies(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthGroupsGroupIdPoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.groups>[0],
  params2: Parameters<ReturnType<typeof client.auth.groups>['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.auth.groups>['policies']>['delete']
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
  const mutationDefaults = getDeleteAuthGroupsGroupIdPoliciesPolicyIdMutationOptions<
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

export function getRepositoriesQueryKey(options?: Parameters<typeof client.repositories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories', keyArgs] as const
}

export function getRepositoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.get>>['error'], null>,
>(options?: Parameters<typeof client.repositories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesQueryKey>
  >({
    queryKey: getRepositoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.repositories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRepositories<
  TData = Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repositories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRepositoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRepositories<
  TData = Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repositories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRepositoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRepositoriesMutationKey() {
  return ['repositories', '/repositories', 'POST'] as const
}

export function getPostRepositoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.repositories.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.repositories.post>[0]
      options?: Parameters<typeof client.repositories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositories<
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.repositories.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.repositories.post>[0]
          options?: Parameters<typeof client.repositories.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepositoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryQueryKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}', params] as const
}

export function getRepositoriesRepositoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryQueryKey>
  >({
    queryKey: getRepositoriesRepositoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepository<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepository<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteRepositoriesRepositoryMutationKey() {
  return ['repositories', '/repositories/{repository}', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.repositories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRepositoriesRepository<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.repositories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRepositoriesRepositoryMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataQueryKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/metadata', params] as const
}

export function getRepositoriesRepositoryMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryMetadataQueryKey>
  >({
    queryKey: getRepositoriesRepositoryMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryMetadataMutationKey() {
  return ['repositories', '/repositories/{repository}/metadata', 'POST'] as const
}

export function getPostRepositoriesRepositoryMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['metadata']['post']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['metadata']['post']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['metadata']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryMetadataMutationOptions<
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

export function getDeleteRepositoriesRepositoryMetadataMutationKey() {
  return ['repositories', '/repositories/{repository}/metadata', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['metadata']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['metadata']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).metadata.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRepositoriesRepositoryMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['metadata']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['metadata']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRepositoriesRepositoryMetadataMutationOptions<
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

export function getRepositoriesRepositorySettingsGcRulesQueryKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/settings/gc_rules', params] as const
}

export function getRepositoriesRepositorySettingsGcRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositorySettingsGcRulesQueryKey>
  >({
    queryKey: getRepositoriesRepositorySettingsGcRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .settings.gc_rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositorySettingsGcRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositorySettingsGcRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositorySettingsGcRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositorySettingsGcRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositorySettingsGcRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositorySettingsGcRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositorySettingsGcRulesMutationKey() {
  return ['repositories', '/repositories/{repository}/settings/gc_rules', 'PUT'] as const
}

export function getPutRepositoriesRepositorySettingsGcRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositorySettingsGcRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).settings.gc_rules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositorySettingsGcRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.repositories>['settings']['gc_rules']['put']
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
  const mutationDefaults = getPutRepositoriesRepositorySettingsGcRulesMutationOptions<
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

export function getDeleteRepositoriesRepositorySettingsGcRulesMutationKey() {
  return ['repositories', '/repositories/{repository}/settings/gc_rules', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositorySettingsGcRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositorySettingsGcRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .settings.gc_rules.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRepositoriesRepositorySettingsGcRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.repositories>['settings']['gc_rules']['delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositorySettingsGcRulesMutationOptions<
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

export function getRepositoriesRepositorySettingsBranchProtectionQueryKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/settings/branch_protection', params] as const
}

export function getRepositoriesRepositorySettingsBranchProtectionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<
    ReturnType<typeof client.repositories>['settings']['branch_protection']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositorySettingsBranchProtectionQueryKey>
  >({
    queryKey: getRepositoriesRepositorySettingsBranchProtectionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .settings.branch_protection.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositorySettingsBranchProtection<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.repositories>['settings']['branch_protection']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositorySettingsBranchProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.repositories>['settings']['branch_protection']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositorySettingsBranchProtectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositorySettingsBranchProtection<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.repositories>['settings']['branch_protection']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositorySettingsBranchProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.repositories>['settings']['branch_protection']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositorySettingsBranchProtectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositorySettingsBranchProtectionMutationKey() {
  return ['repositories', '/repositories/{repository}/settings/branch_protection', 'PUT'] as const
}

export function getPutRepositoriesRepositorySettingsBranchProtectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositorySettingsBranchProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .settings.branch_protection.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositorySettingsBranchProtection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['settings']['branch_protection']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.repositories>['settings']['branch_protection']['put']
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
  const mutationDefaults = getPutRepositoriesRepositorySettingsBranchProtectionMutationOptions<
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

export function getPutRepositoriesRepositoryRefsDumpMutationKey() {
  return ['repositories', '/repositories/{repository}/refs/dump', 'PUT'] as const
}

export function getPutRepositoriesRepositoryRefsDumpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['dump']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['dump']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.repositories>['refs']['dump']['put']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['refs']['dump']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryRefsDumpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).refs.dump.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryRefsDump<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['dump']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['dump']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.repositories>['refs']['dump']['put']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['refs']['dump']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRepositoriesRepositoryRefsDumpMutationOptions<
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

export function getPutRepositoriesRepositoryRefsRestoreMutationKey() {
  return ['repositories', '/repositories/{repository}/refs/restore', 'PUT'] as const
}

export function getPutRepositoriesRepositoryRefsRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['restore']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['restore']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['refs']['restore']['put']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['refs']['restore']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryRefsRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).refs.restore.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryRefsRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['restore']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['restore']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['refs']['restore']['put']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['refs']['restore']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRepositoriesRepositoryRefsRestoreMutationOptions<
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

export function getRepositoriesRepositoryDumpQueryKey(
  params: Parameters<typeof client.repositories>[0],
  options: Parameters<ReturnType<typeof client.repositories>['dump']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/dump', params, keyArgs] as const
}

export function getRepositoriesRepositoryDumpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: Parameters<ReturnType<typeof client.repositories>['dump']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryDumpQueryKey>
  >({
    queryKey: getRepositoriesRepositoryDumpQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .dump.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryDump<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryDumpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.repositories>['dump']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getRepositoriesRepositoryDumpQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryDump<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryDumpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.repositories>['dump']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryDumpQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryDumpMutationKey() {
  return ['repositories', '/repositories/{repository}/dump', 'POST'] as const
}

export function getPostRepositoriesRepositoryDumpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.repositories>['dump']['post']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['dump']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryDumpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).dump.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryDump<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.repositories>['dump']['post']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['dump']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryDumpMutationOptions<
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

export function getRepositoriesRepositoryRestoreQueryKey(
  params: Parameters<typeof client.repositories>[0],
  options: Parameters<ReturnType<typeof client.repositories>['restore']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/restore', params, keyArgs] as const
}

export function getRepositoriesRepositoryRestoreQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: Parameters<ReturnType<typeof client.repositories>['restore']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRestoreQueryKey>
  >({
    queryKey: getRepositoriesRepositoryRestoreQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .restore.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryRestore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRestoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.repositories>['restore']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getRepositoriesRepositoryRestoreQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRestore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRestoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.repositories>['restore']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRestoreQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryRestoreMutationKey() {
  return ['repositories', '/repositories/{repository}/restore', 'POST'] as const
}

export function getPostRepositoriesRepositoryRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['restore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['restore']['post']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['restore']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryRestoreMutationOptions<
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

export function getRepositoriesRepositoryTagsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/tags', params, keyArgs] as const
}

export function getRepositoriesRepositoryTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryTagsQueryKey>
  >({
    queryKey: getRepositoriesRepositoryTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryTagsMutationKey() {
  return ['repositories', '/repositories/{repository}/tags', 'POST'] as const
}

export function getPostRepositoriesRepositoryTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryTagsMutationOptions<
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

export function getRepositoriesRepositoryTagsTagQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['tags']>[0],
) {
  return ['repositories', '/repositories/{repository}/tags/{tag}', params, params2] as const
}

export function getRepositoriesRepositoryTagsTagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['tags']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryTagsTagQueryKey>
  >({
    queryKey: getRepositoriesRepositoryTagsTagQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .tags(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryTagsTag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['tags']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryTagsTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryTagsTagQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryTagsTag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['tags']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryTagsTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryTagsTagQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteRepositoriesRepositoryTagsTagMutationKey() {
  return ['repositories', '/repositories/{repository}/tags/{tag}', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryTagsTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryTagsTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRepositoriesRepositoryTagsTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositoryTagsTagMutationOptions<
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

export function getRepositoriesRepositoryBranchesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/branches', params, keyArgs] as const
}

export function getRepositoriesRepositoryBranchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['branches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesQueryKey>
  >({
    queryKey: getRepositoriesRepositoryBranchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryBranchesMutationKey() {
  return ['repositories', '/repositories/{repository}/branches', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['branches']['post']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['branches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).branches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryBranches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['branches']['post']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['branches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryBranchesMutationOptions<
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

export function getRepositoriesRepositoryRefsRefCommitsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/commits',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryRefsRefCommitsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsRefCommitsQueryKey>
  >({
    queryKey: getRepositoriesRepositoryRefsRefCommitsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .refs(params2)
        .commits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryRefsRefCommits<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsRefCommitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsRefCommitsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsRefCommits<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsRefCommitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsRefCommitsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryBranchesBranchCommitsMutationKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/commits', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesBranchCommitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchCommitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .commits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchCommits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['commits']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchCommitsMutationOptions<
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

export function getPostRepositoriesRepositoryCommitsMutationKey() {
  return ['repositories', '/repositories/{repository}/commits', 'POST'] as const
}

export function getPostRepositoriesRepositoryCommitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['commits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['commits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['commits']['post']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['commits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryCommitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).commits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryCommits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['commits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['commits']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['commits']['post']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['commits']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryCommitsMutationOptions<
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

export function getRepositoriesRepositoryBranchesBranchQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return ['repositories', '/repositories/{repository}/branches/{branch}', params, params2] as const
}

export function getRepositoriesRepositoryBranchesBranchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesBranchQueryKey>
  >({
    queryKey: getRepositoriesRepositoryBranchesBranchQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryBranchesBranch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchesBranch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositoryBranchesBranchMutationKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}', 'PUT'] as const
}

export function getPutRepositoriesRepositoryBranchesBranchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).branches(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['put']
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
  const mutationDefaults = getPutRepositoriesRepositoryBranchesBranchMutationOptions<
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

export function getDeleteRepositoriesRepositoryBranchesBranchMutationKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryBranchesBranchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryBranchesBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRepositoriesRepositoryBranchesBranch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositoryBranchesBranchMutationOptions<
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

export function getPutRepositoriesRepositoryBranchesBranchHardResetMutationKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/hard_reset', 'PUT'] as const
}

export function getPutRepositoriesRepositoryBranchesBranchHardResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchHardResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .hard_reset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchHardReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['hard_reset']['put']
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
  const mutationDefaults = getPutRepositoriesRepositoryBranchesBranchHardResetMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchRevertMutationKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/revert', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesBranchRevertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchRevertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .revert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchRevert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['revert']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchRevertMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchCherryPickMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/cherry-pick',
    'POST',
  ] as const
}

export function getPostRepositoriesRepositoryBranchesBranchCherryPickMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchCherryPickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        ['cherry-pick'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchCherryPick<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['cherry-pick']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchCherryPickMutationOptions<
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

export function getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey>
  >({
    queryKey: getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .refs(params2)
        .merge(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
    'POST',
  ] as const
}

export function getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .refs(params2)
        .merge(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryRefsSourceRefMergeDestinationBranch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['post']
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
    getPostRepositoriesRepositoryRefsSourceRefMergeDestinationBranchMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryBranchesBranchDiffQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/diff',
    params,
    params2,
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchDiffQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesBranchDiffQueryKey>
  >({
    queryKey: getRepositoriesRepositoryBranchesBranchDiffQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .diff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryBranchesBranchDiff<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchDiffQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchesBranchDiff<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchDiffQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{leftRef}/diff/{rightRef}',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey>
  >({
    queryKey: getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .refs(params2)
        .diff(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryRefsLeftRefDiffRightRef<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsLeftRefDiffRightRef<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryCommitsCommitIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['commits']>[0],
) {
  return ['repositories', '/repositories/{repository}/commits/{commitId}', params, params2] as const
}

export function getRepositoriesRepositoryCommitsCommitIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['commits']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryCommitsCommitIdQueryKey>
  >({
    queryKey: getRepositoriesRepositoryCommitsCommitIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .commits(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryCommitsCommitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['commits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryCommitsCommitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryCommitsCommitIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryCommitsCommitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['commits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryCommitsCommitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryCommitsCommitIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsRefObjectsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsQueryKey>
  >({
    queryKey: getRepositoriesRepositoryRefsRefObjectsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .refs(params2)
        .objects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryRefsRefObjects<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsRefObjects<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHeadRepositoriesRepositoryRefsRefObjectsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
) {
  return ['repositories', '/repositories/{repository}/refs/{ref}/objects', params, params2] as const
}

export function getHeadRepositoriesRepositoryRefsRefObjectsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadRepositoriesRepositoryRefsRefObjectsQueryKey>
  >({
    queryKey: getHeadRepositoriesRepositoryRefsRefObjectsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .refs(params2)
        .objects.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadRepositoriesRepositoryRefsRefObjects<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadRepositoriesRepositoryRefsRefObjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadRepositoriesRepositoryRefsRefObjectsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadRepositoriesRepositoryRefsRefObjects<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadRepositoriesRepositoryRefsRefObjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadRepositoriesRepositoryRefsRefObjectsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryBranchesBranchStagingPmpuMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/pmpu',
    'POST',
  ] as const
}

export function getPostRepositoriesRepositoryBranchesBranchStagingPmpuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchStagingPmpuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .staging.pmpu.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchStagingPmpu<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['staging']['pmpu']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['pmpu']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['pmpu']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchStagingPmpuMutationOptions<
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

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}',
    'PUT',
  ] as const
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .staging.pmpu(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['put']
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
    getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}',
    'DELETE',
  ] as const
}

export function getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .staging.pmpu(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['delete']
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
    getDeleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}',
    'PUT',
  ] as const
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['parts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
    >['parts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['parts']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['parts']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['parts']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .staging.pmpu(params3)
        .parts(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['parts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
    >['parts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
                >['parts']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['parts']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['parts']
            >['put']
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
    getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}/copy',
    'PUT',
  ] as const
}

export function getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['parts']
        >['copy']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
    >['parts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
            >['parts']
          >['copy']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['parts']
        >['copy']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['parts']
        >['copy']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .staging.pmpu(params3)
        .parts(params4)
        .copy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
          >['parts']
        >['copy']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
    >['parts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
                >['parts']
              >['copy']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['parts']
            >['copy']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
              >['parts']
            >['copy']['put']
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
    getPutRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/backing',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchStagingBackingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['staging']['backing']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey>
  >({
    queryKey: getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .staging.backing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryBranchesBranchStagingBacking<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['staging']['backing']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchStagingBackingQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchesBranchStagingBacking<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['staging']['backing']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchStagingBackingQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositoryBranchesBranchStagingBackingMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/backing',
    'PUT',
  ] as const
}

export function getPutRepositoriesRepositoryBranchesBranchStagingBackingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['staging']['backing']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchStagingBackingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .staging.backing.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchStagingBacking<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['staging']['backing']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['backing']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['staging']['backing']['put']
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
  const mutationDefaults = getPutRepositoriesRepositoryBranchesBranchStagingBackingMutationOptions<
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

export function getRepositoriesRepositoryBranchesBranchImportQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/import',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchImportQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesBranchImportQueryKey>
  >({
    queryKey: getRepositoriesRepositoryBranchesBranchImportQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .import.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryBranchesBranchImport<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchImportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchImportQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchesBranchImport<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchImportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchImportQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryBranchesBranchImportMutationKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/import', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesBranchImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchImportMutationOptions<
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

export function getDeleteRepositoriesRepositoryBranchesBranchImportMutationKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/import', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryBranchesBranchImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryBranchesBranchImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .import.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRepositoriesRepositoryBranchesBranchImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositoryBranchesBranchImportMutationOptions<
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

export function getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/objects/stage_allowed',
    params,
    params2,
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stage_allowed']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stage_allowed']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.repositories>['branches']
    >['objects']['stage_allowed']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['stage_allowed']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey>
  >({
    queryKey: getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .objects.stage_allowed.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryBranchesBranchObjectsStageAllowed<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stage_allowed']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stage_allowed']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['objects']['stage_allowed']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.repositories>['branches']
      >['objects']['stage_allowed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchesBranchObjectsStageAllowed<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stage_allowed']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stage_allowed']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['objects']['stage_allowed']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.repositories>['branches']
      >['objects']['stage_allowed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsMutationKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/objects', 'PUT'] as const
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .objects.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchObjects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['put']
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
  const mutationDefaults = getPutRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchObjectsMutationKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/objects', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .objects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchObjects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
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

export function getDeleteRepositoriesRepositoryBranchesBranchObjectsMutationKey() {
  return ['repositories', '/repositories/{repository}/branches/{branch}/objects', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryBranchesBranchObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .objects.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRepositoriesRepositoryBranchesBranchObjects<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositoryBranchesBranchObjectsMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchObjectsDeleteMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/objects/delete',
    'POST',
  ] as const
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchObjectsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .objects.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchObjectsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['objects']['delete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['delete']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['delete']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchObjectsDeleteMutationOptions<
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

export function getPostRepositoriesRepositoryBranchesBranchObjectsCopyMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/objects/copy',
    'POST',
  ] as const
}

export function getPostRepositoriesRepositoryBranchesBranchObjectsCopyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['copy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['copy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['copy']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['copy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchesBranchObjectsCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .objects.copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryBranchesBranchObjectsCopy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['objects']['copy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['objects']['copy']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['copy']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['copy']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchesBranchObjectsCopyMutationOptions<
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

export function getRepositoriesRepositoryRefsRefObjectsStatQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects/stat',
    params,
    params2,
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsStatQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsStatQueryKey>
  >({
    queryKey: getRepositoriesRepositoryRefsRefObjectsStatQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .refs(params2)
        .objects.stat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryRefsRefObjectsStat<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsStatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsStatQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsRefObjectsStat<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsStatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsStatQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataMutationKey() {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/objects/stat/user_metadata',
    'PUT',
  ] as const
}

export function getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stat']['user_metadata']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>['branches']
          >['objects']['stat']['user_metadata']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stat']['user_metadata']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stat']['user_metadata']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branches(params2)
        .objects.stat.user_metadata.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['branches']
        >['objects']['stat']['user_metadata']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['branches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['branches']
              >['objects']['stat']['user_metadata']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['stat']['user_metadata']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.repositories>['branches']
            >['objects']['stat']['user_metadata']['put']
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
    getPutRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataMutationOptions<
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

export function getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects/underlyingProperties',
    params,
    params2,
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['refs']
        >['objects']['underlyingProperties']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['refs']
        >['objects']['underlyingProperties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.repositories>['refs']
    >['objects']['underlyingProperties']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.repositories>['refs']
          >['objects']['underlyingProperties']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey>
  >({
    queryKey: getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .refs(params2)
        .objects.underlyingProperties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryRefsRefObjectsUnderlyingProperties<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['refs']
        >['objects']['underlyingProperties']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['refs']
        >['objects']['underlyingProperties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['refs']
              >['objects']['underlyingProperties']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.repositories>['refs']
      >['objects']['underlyingProperties']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsRefObjectsUnderlyingProperties<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['refs']
        >['objects']['underlyingProperties']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.repositories>['refs']
        >['objects']['underlyingProperties']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.repositories>['refs']
              >['objects']['underlyingProperties']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.repositories>['refs']
      >['objects']['underlyingProperties']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsRefObjectsLsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects/ls',
    params,
    params2,
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsLsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsLsQueryKey>
  >({
    queryKey: getRepositoriesRepositoryRefsRefObjectsLsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .refs(params2)
        .objects.ls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryRefsRefObjectsLs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsLsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsLsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryRefsRefObjectsLs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsLsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryRefsRefObjectsLsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryRefsBranchSymlinkMutationKey() {
  return ['repositories', '/repositories/{repository}/refs/{branch}/symlink', 'POST'] as const
}

export function getPostRepositoriesRepositoryRefsBranchSymlinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryRefsBranchSymlinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .refs(params2)
        .symlink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryRefsBranchSymlink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['refs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['refs']>['symlink']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryRefsBranchSymlinkMutationOptions<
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

export function getRepositoriesRepositoryActionsRunsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['actions']['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/actions/runs', params, keyArgs] as const
}

export function getRepositoriesRepositoryActionsRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['actions']['runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryActionsRunsQueryKey>
  >({
    queryKey: getRepositoriesRepositoryActionsRunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .actions.runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryActionsRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryActionsRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['actions']['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryActionsRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryActionsRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryActionsRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['actions']['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryActionsRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/actions/runs/{run_id}',
    params,
    params2,
  ] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdQueryKey>
  >({
    queryKey: getRepositoriesRepositoryActionsRunsRunIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .actions.runs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryActionsRunsRunId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryActionsRunsRunId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/actions/runs/{run_id}/hooks',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey>
  >({
    queryKey: getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .actions.runs(params2)
        .hooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryActionsRunsRunIdHooks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdHooksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryActionsRunsRunIdHooks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdHooksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
  >[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/actions/runs/{run_id}/hooks/{hook_run_id}/output',
    params,
    params2,
    params3,
  ] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
        >['output']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
        >['output']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
    >['output']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
          >['output']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey>
  >({
    queryKey: getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .actions.runs(params2)
        .hooks(params3)
        .output.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
        >['output']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
        >['output']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
              >['output']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
      >['output']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
        >['output']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
        >['output']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
              >['output']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
      >['output']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['object']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/metadata/object/{type}/{object_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['object']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey>
  >({
    queryKey: getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .metadata.object(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryMetadataObjectTypeObjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['object']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryMetadataObjectTypeObjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['object']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['meta_range']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/metadata/meta_range/{meta_range}',
    params,
    params2,
  ] as const
}

export function getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['meta_range']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey>
  >({
    queryKey: getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .metadata.meta_range(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryMetadataMetaRangeMetaRange<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['meta_range']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryMetadataMetaRangeMetaRange<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['meta_range']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataRangeRangeQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['range']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/metadata/range/{range}',
    params,
    params2,
  ] as const
}

export function getRepositoriesRepositoryMetadataRangeRangeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['range']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryMetadataRangeRangeQueryKey>
  >({
    queryKey: getRepositoriesRepositoryMetadataRangeRangeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .metadata.range(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryMetadataRangeRange<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['range']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryMetadataRangeRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryMetadataRangeRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryMetadataRangeRange<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['metadata']['range']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryMetadataRangeRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryMetadataRangeRangeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryGcRulesSetAllowedQueryKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/gc/rules/set_allowed', params] as const
}

export function getRepositoriesRepositoryGcRulesSetAllowedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<
    ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryGcRulesSetAllowedQueryKey>
  >({
    queryKey: getRepositoriesRepositoryGcRulesSetAllowedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .gc.rules.set_allowed.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryGcRulesSetAllowed<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryGcRulesSetAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryGcRulesSetAllowedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryGcRulesSetAllowed<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryGcRulesSetAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryGcRulesSetAllowedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryGcRulesQueryKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/gc/rules', params] as const
}

export function getRepositoriesRepositoryGcRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryGcRulesQueryKey>
  >({
    queryKey: getRepositoriesRepositoryGcRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .gc.rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryGcRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryGcRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryGcRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryGcRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryGcRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryGcRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryGcRulesMutationKey() {
  return ['repositories', '/repositories/{repository}/gc/rules', 'POST'] as const
}

export function getPostRepositoriesRepositoryGcRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryGcRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).gc.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryGcRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['post']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryGcRulesMutationOptions<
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

export function getDeleteRepositoriesRepositoryGcRulesMutationKey() {
  return ['repositories', '/repositories/{repository}/gc/rules', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryGcRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryGcRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).gc.rules.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRepositoriesRepositoryGcRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRepositoriesRepositoryGcRulesMutationOptions<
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

export function getPostRepositoriesRepositoryGcPrepareCommitsMutationKey() {
  return ['repositories', '/repositories/{repository}/gc/prepare_commits', 'POST'] as const
}

export function getPostRepositoriesRepositoryGcPrepareCommitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryGcPrepareCommitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .gc.prepare_commits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryGcPrepareCommits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.repositories>['gc']['prepare_commits']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryGcPrepareCommitsMutationOptions<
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

export function getPostRepositoriesRepositoryGcPrepareCommitsAsyncMutationKey() {
  return ['repositories', '/repositories/{repository}/gc/prepare_commits/async', 'POST'] as const
}

export function getPostRepositoriesRepositoryGcPrepareCommitsAsyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryGcPrepareCommitsAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .gc.prepare_commits.async.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryGcPrepareCommitsAsync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.repositories>['gc']['prepare_commits']['async']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryGcPrepareCommitsAsyncMutationOptions<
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

export function getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey(
  params: Parameters<typeof client.repositories>[0],
  options: Parameters<
    ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/gc/prepare_commits/status',
    params,
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryGcPrepareCommitsStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: Parameters<
    ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey>
  >({
    queryKey: getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .gc.prepare_commits.status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryGcPrepareCommitsStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getRepositoriesRepositoryGcPrepareCommitsStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryGcPrepareCommitsStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryGcPrepareCommitsStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryGcPrepareUncommitedMutationKey() {
  return ['repositories', '/repositories/{repository}/gc/prepare_uncommited', 'POST'] as const
}

export function getPostRepositoriesRepositoryGcPrepareUncommitedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryGcPrepareUncommitedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .gc.prepare_uncommited.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryGcPrepareUncommited<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.repositories>['gc']['prepare_uncommited']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryGcPrepareUncommitedMutationOptions<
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

export function getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/branch_protection/set_allowed',
    params,
  ] as const
}

export function getRepositoriesRepositoryBranchProtectionSetAllowedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<
    ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey>
  >({
    queryKey: getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .branch_protection.set_allowed.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryBranchProtectionSetAllowed<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchProtectionSetAllowedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchProtectionSetAllowed<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchProtectionSetAllowedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryBranchProtectionQueryKey(
  params: Parameters<typeof client.repositories>[0],
) {
  return ['repositories', '/repositories/{repository}/branch_protection', params] as const
}

export function getRepositoriesRepositoryBranchProtectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['branch_protection']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryBranchProtectionQueryKey>
  >({
    queryKey: getRepositoriesRepositoryBranchProtectionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .branch_protection.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryBranchProtection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['branch_protection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryBranchProtectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryBranchProtection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryBranchProtectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['branch_protection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryBranchProtectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryBranchProtectionMutationKey() {
  return ['repositories', '/repositories/{repository}/branch_protection', 'POST'] as const
}

export function getPostRepositoriesRepositoryBranchProtectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['branch_protection']['post']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['branch_protection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryBranchProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branch_protection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryBranchProtection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['branch_protection']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.repositories>['branch_protection']['post']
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
  const mutationDefaults = getPostRepositoriesRepositoryBranchProtectionMutationOptions<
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

export function getDeleteRepositoriesRepositoryBranchProtectionMutationKey() {
  return ['repositories', '/repositories/{repository}/branch_protection', 'DELETE'] as const
}

export function getDeleteRepositoriesRepositoryBranchProtectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['branch_protection']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['branch_protection']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRepositoriesRepositoryBranchProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .branch_protection.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRepositoriesRepositoryBranchProtection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.repositories>['branch_protection']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.repositories>['branch_protection']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['branch_protection']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.repositories>['branch_protection']['delete']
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
  const mutationDefaults = getDeleteRepositoriesRepositoryBranchProtectionMutationOptions<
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

export function getRepositoriesRepositoryPullsQueryKey(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['pulls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/pulls', params, keyArgs] as const
}

export function getRepositoriesRepositoryPullsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: Parameters<ReturnType<typeof client.repositories>['pulls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryPullsQueryKey>
  >({
    queryKey: getRepositoriesRepositoryPullsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .pulls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryPulls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryPullsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['pulls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryPullsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryPulls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryPullsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.repositories>['pulls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryPullsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRepositoriesRepositoryPullsMutationKey() {
  return ['repositories', '/repositories/{repository}/pulls', 'POST'] as const
}

export function getPostRepositoriesRepositoryPullsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.repositories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.repositories>['pulls']['post']>[0]
      options?: Parameters<ReturnType<typeof client.repositories>['pulls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRepositoriesRepositoryPullsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).pulls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRepositoriesRepositoryPulls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.repositories>['pulls']['post']>[0]
          options?: Parameters<ReturnType<typeof client.repositories>['pulls']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRepositoriesRepositoryPullsMutationOptions<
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

export function getRepositoriesRepositoryPullsPullRequestQueryKey(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
) {
  return [
    'repositories',
    '/repositories/{repository}/pulls/{pull_request}',
    params,
    params2,
  ] as const
}

export function getRepositoriesRepositoryPullsPullRequestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRepositoriesRepositoryPullsPullRequestQueryKey>
  >({
    queryKey: getRepositoriesRepositoryPullsPullRequestQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .repositories(params)
        .pulls(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRepositoriesRepositoryPullsPullRequest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryPullsPullRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRepositoriesRepositoryPullsPullRequestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRepositoriesRepositoryPullsPullRequest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRepositoriesRepositoryPullsPullRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRepositoriesRepositoryPullsPullRequestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchRepositoriesRepositoryPullsPullRequestMutationKey() {
  return ['repositories', '/repositories/{repository}/pulls/{pull_request}', 'PATCH'] as const
}

export function getPatchRepositoriesRepositoryPullsPullRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRepositoriesRepositoryPullsPullRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.repositories(params).pulls(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRepositoriesRepositoryPullsPullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']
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
  const mutationDefaults = getPatchRepositoriesRepositoryPullsPullRequestMutationOptions<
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

export function getPutRepositoriesRepositoryPullsPullRequestMergeMutationKey() {
  return ['repositories', '/repositories/{repository}/pulls/{pull_request}/merge', 'PUT'] as const
}

export function getPutRepositoriesRepositoryPullsPullRequestMergeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRepositoriesRepositoryPullsPullRequestMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .repositories(params)
        .pulls(params2)
        .merge.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRepositoriesRepositoryPullsPullRequestMerge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.repositories>[0],
  params2: Parameters<ReturnType<typeof client.repositories>['pulls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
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
  const mutationDefaults = getPutRepositoriesRepositoryPullsPullRequestMergeMutationOptions<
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

export function getHealthcheckQueryKey() {
  return ['healthcheck', '/healthcheck'] as const
}

export function getHealthcheckQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthcheck.get>>['error'], null>,
>(options?: Parameters<typeof client.healthcheck.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthcheckQueryKey>
  >({
    queryKey: getHealthcheckQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.healthcheck.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthcheck<
  TData = Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthcheck.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthcheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthcheck<
  TData = Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthcheck.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthcheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigVersionQueryKey() {
  return ['config', '/config/version'] as const
}

export function getConfigVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.version.get>>['error'], null>,
>(options?: Parameters<typeof client.config.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigVersionQueryKey>
  >({
    queryKey: getConfigVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigVersion<
  TData = Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigVersion<
  TData = Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigStorageQueryKey() {
  return ['config', '/config/storage'] as const
}

export function getConfigStorageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.storage.get>>['error'], null>,
>(options?: Parameters<typeof client.config.storage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigStorageQueryKey>
  >({
    queryKey: getConfigStorageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigStorage<
  TData = Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.storage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigStorageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigStorage<
  TData = Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.storage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigStorageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigGarbageCollectionQueryKey() {
  return ['config', '/config/garbage-collection'] as const
}

export function getConfigGarbageCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.config)['garbage-collection']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfigGarbageCollectionQueryKey>
  >({
    queryKey: getConfigGarbageCollectionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config['garbage-collection'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigGarbageCollection<
  TData = Extract<
    Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigGarbageCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.config)['garbage-collection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigGarbageCollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigGarbageCollection<
  TData = Extract<
    Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigGarbageCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.config)['garbage-collection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigGarbageCollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStatisticsMutationKey() {
  return ['statistics', '/statistics', 'POST'] as const
}

export function getPostStatisticsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.statistics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.statistics.post>[0]
      options?: Parameters<typeof client.statistics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.statistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatistics<
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.statistics.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.statistics.post>[0]
          options?: Parameters<typeof client.statistics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStatisticsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsageReportSummaryQueryKey() {
  return ['usage-report', '/usage-report/summary'] as const
}

export function getUsageReportSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['usage-report']['summary']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsageReportSummaryQueryKey>
  >({
    queryKey: getUsageReportSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['usage-report'].summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsageReportSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsageReportSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['usage-report']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsageReportSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsageReportSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsageReportSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['usage-report']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsageReportSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
