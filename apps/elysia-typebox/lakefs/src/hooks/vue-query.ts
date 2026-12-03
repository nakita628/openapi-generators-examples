import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup_comm_prefs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup_comm_prefs.post>[0]
            options?: Parameters<typeof client.setup_comm_prefs.post>[1]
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

export function getSetupLakefsQueryOptions(
  options?: Parameters<typeof client.setup_lakefs.get>[0],
) {
  return {
    queryKey: getSetupLakefsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup_lakefs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupLakefs<
  TData = Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup_lakefs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.setup_lakefs.get>>, { error: null }>['data'],
          ReturnType<typeof getSetupLakefsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup_lakefs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupLakefsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup_lakefs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setup_lakefs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.setup_lakefs.post>[0]
            options?: Parameters<typeof client.setup_lakefs.post>[1]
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

export function getUserQueryOptions(options?: Parameters<typeof client.user.get>[0]) {
  return {
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          ReturnType<typeof getUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sts.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sts.login.post>[0]
            options?: Parameters<typeof client.sts.login.post>[1]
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

export function getAuthUsersQueryOptions(options?: Parameters<typeof client.auth.users.get>[0]) {
  return {
    queryKey: getAuthUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthUsers<
  TData = Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.users.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.users.post>[0]
            options?: Parameters<typeof client.auth.users.post>[1]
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

export function getAuthUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
) {
  return ['auth', '/auth/users/{userId}', toValue(params)] as const
}

export function getAuthUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAuthUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>) {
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
      const { data, error } = await client.auth.users(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAuthGroupsQueryOptions(options?: Parameters<typeof client.auth.groups.get>[0]) {
  return {
    queryKey: getAuthGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthGroups<
  TData = Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.groups.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.groups.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.groups.post>[0]
            options?: Parameters<typeof client.auth.groups.post>[1]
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

export function getAuthGroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
) {
  return ['auth', '/auth/groups/{groupId}', toValue(params)] as const
}

export function getAuthGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthGroupsGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthGroupsGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>) {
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
      const { data, error } = await client.auth.groups(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAuthPoliciesQueryOptions(
  options?: Parameters<typeof client.auth.policies.get>[0],
) {
  return {
    queryKey: getAuthPoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.policies.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthPoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthPoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.policies.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.policies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.policies.post>[0]
            options?: Parameters<typeof client.auth.policies.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.policies>[0]>,
) {
  return ['auth', '/auth/policies/{policyId}', toValue(params)] as const
}

export function getAuthPoliciesPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.policies>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.policies>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthPoliciesPolicyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .policies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.policies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.policies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthPoliciesPolicyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAuthPoliciesPolicyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .policies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.policies>[0]>) {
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
      const { data, error } = await client.auth.policies(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.policies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.policies>[0]>) {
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
      const { data, error } = await client.auth.policies(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.policies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/groups/{groupId}/members', toValue(params), keyArgs] as const
}

export function getAuthGroupsGroupIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.groups>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthGroupsGroupIdMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .groups(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.groups>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthGroupsGroupIdMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAuthGroupsGroupIdMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .groups(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.groups>['members']>[0]>,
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
      const { data, error } = await client.auth
        .groups(toValue(params))
        .members(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.groups>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.auth.groups>['members']>['put']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.groups>['members']>[0]>,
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
        .groups(toValue(params))
        .members(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.groups>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/credentials', toValue(params), keyArgs] as const
}

export function getAuthUsersUserIdCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.users>['credentials']['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdCredentialsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .users(toValue(params))
        .credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.users>['credentials']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthUsersUserIdCredentialsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdCredentialsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .users(toValue(params))
          .credentials.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>) {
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
      const { data, error } = await client.auth
        .users(toValue(params))
        .credentials.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.users>['credentials']>[0]>,
) {
  return [
    'auth',
    '/auth/users/{userId}/credentials/{accessKeyId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAuthUsersUserIdCredentialsAccessKeyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.users>['credentials']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdCredentialsAccessKeyIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .users(toValue(params))
        .credentials(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.users>['credentials']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.auth.users>['credentials']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthUsersUserIdCredentialsAccessKeyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdCredentialsAccessKeyIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .users(toValue(params))
          .credentials(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.users>['credentials']>[0]>,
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
        .users(toValue(params))
        .credentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.users>['credentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.users>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/groups', toValue(params), keyArgs] as const
}

export function getAuthUsersUserIdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.users>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .users(toValue(params))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.users>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthUsersUserIdGroupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .users(toValue(params))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAuthUsersUserIdPoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.users>['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/policies', toValue(params), keyArgs] as const
}

export function getAuthUsersUserIdPoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.users>['policies']['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdPoliciesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .users(toValue(params))
        .policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.users>['policies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthUsersUserIdPoliciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAuthUsersUserIdPoliciesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .users(toValue(params))
          .policies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.users>['policies']>[0]>,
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
      const { data, error } = await client.auth
        .users(toValue(params))
        .policies(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.users>['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.auth.users>['policies']>['put']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.users>['policies']>[0]>,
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
        .users(toValue(params))
        .policies(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.users>['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>) {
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
        .users(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/users/{userId}/external/principals/ls', toValue(params), keyArgs] as const
}

export function getAuthUsersUserIdExternalPrincipalsLsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAuthUsersUserIdExternalPrincipalsLsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .users(toValue(params))
        .external.principals.ls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.auth.users>['external']['principals']['ls']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthUsersUserIdExternalPrincipalsLsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAuthUsersUserIdExternalPrincipalsLsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .users(toValue(params))
          .external.principals.ls.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAuthExternalPrincipalsQueryKey() {
  return ['auth', '/auth/external/principals'] as const
}

export function getAuthExternalPrincipalsQueryOptions(
  options?: Parameters<typeof client.auth.external.principals.get>[0],
) {
  return {
    queryKey: getAuthExternalPrincipalsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.external.principals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.external.principals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.auth.external.principals.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthExternalPrincipalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.external.principals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthExternalPrincipalsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.external.principals.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAuthGroupsGroupIdPoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.groups>['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/groups/{groupId}/policies', toValue(params), keyArgs] as const
}

export function getAuthGroupsGroupIdPoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.auth.groups>['policies']['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthGroupsGroupIdPoliciesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth
        .groups(toValue(params))
        .policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.groups>['policies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthGroupsGroupIdPoliciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAuthGroupsGroupIdPoliciesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth
          .groups(toValue(params))
          .policies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.groups>['policies']>[0]>,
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
      const { data, error } = await client.auth
        .groups(toValue(params))
        .policies(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.groups>['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.auth.groups>['policies']>['put']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.groups>['policies']>[0]>,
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
        .groups(toValue(params))
        .policies(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.auth.groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.auth.groups>['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getRepositoriesQueryOptions(
  options?: Parameters<typeof client.repositories.get>[0],
) {
  return {
    queryKey: getRepositoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.repositories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRepositories<
  TData = Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.repositories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.repositories.get>>, { error: null }>['data'],
          ReturnType<typeof getRepositoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.repositories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRepositoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.repositories.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.repositories.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.repositories.post>[0]
            options?: Parameters<typeof client.repositories.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
) {
  return ['repositories', '/repositories/{repository}', toValue(params)] as const
}

export function getRepositoriesRepositoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client.repositories(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
) {
  return ['repositories', '/repositories/{repository}/metadata', toValue(params)] as const
}

export function getRepositoriesRepositoryMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryMetadataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client
        .repositories(toValue(params))
        .metadata.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client
        .repositories(toValue(params))
        .metadata.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
) {
  return ['repositories', '/repositories/{repository}/settings/gc_rules', toValue(params)] as const
}

export function getRepositoriesRepositorySettingsGcRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositorySettingsGcRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .settings.gc_rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositorySettingsGcRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositorySettingsGcRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .settings.gc_rules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client
        .repositories(toValue(params))
        .settings.gc_rules.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.repositories>['settings']['gc_rules']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.repositories>['settings']['gc_rules']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['settings']['gc_rules']['put']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
        .repositories(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/settings/branch_protection',
    toValue(params),
  ] as const
}

export function getRepositoriesRepositorySettingsBranchProtectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<
    ReturnType<typeof client.repositories>['settings']['branch_protection']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositorySettingsBranchProtectionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .settings.branch_protection.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.repositories>['settings']['branch_protection']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositorySettingsBranchProtectionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositorySettingsBranchProtectionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .settings.branch_protection.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
        .repositories(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client
        .repositories(toValue(params))
        .refs.dump.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client
        .repositories(toValue(params))
        .refs.restore.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['refs']['restore']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.repositories>['refs']['restore']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['refs']['restore']['put']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options: Parameters<ReturnType<typeof client.repositories>['dump']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/dump', toValue(params), keyArgs] as const
}

export function getRepositoriesRepositoryDumpQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options: Parameters<ReturnType<typeof client.repositories>['dump']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryDumpQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .dump.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['dump']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryDumpQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryDumpQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .dump.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client.repositories(toValue(params)).dump.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options: Parameters<ReturnType<typeof client.repositories>['restore']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/restore', toValue(params), keyArgs] as const
}

export function getRepositoriesRepositoryRestoreQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options: Parameters<ReturnType<typeof client.repositories>['restore']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryRestoreQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .restore.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['restore']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryRestoreQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryRestoreQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .restore.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client.repositories(toValue(params)).restore.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/tags', toValue(params), keyArgs] as const
}

export function getRepositoriesRepositoryTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryTagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client.repositories(toValue(params)).tags.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['tags']>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/tags/{tag}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryTagsTagQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['tags']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryTagsTagQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .tags(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['tags']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryTagsTagQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryTagsTagQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .tags(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['tags']>[0]>,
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
      const { data, error } = await client
        .repositories(toValue(params))
        .tags(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['tags']>['delete']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/branches', toValue(params), keyArgs] as const
}

export function getRepositoriesRepositoryBranchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['branches']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['branches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryBranchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .branches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client
        .repositories(toValue(params))
        .branches.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/commits',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryRefsRefCommitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryRefsRefCommitsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .refs(toValue(params2))
        .commits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['commits']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryRefsRefCommitsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryRefsRefCommitsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .refs(toValue(params2))
          .commits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client.repositories(toValue(params)).commits.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchesBranchQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .branches(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryBranchesBranchQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchesBranchQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .branches(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
      const { data, error } = await client
        .repositories(toValue(params))
        .branches(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['branches']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['branches']>['put']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>['branches']
                >['cherry-pick']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0]
  >,
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .refs(toValue(params2))
        .merge(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .refs(toValue(params2))
          .merge(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0]
  >,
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
        .repositories(toValue(params))
        .refs(toValue(params2))
        .merge(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['merge']
              >['post']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/diff',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchDiffQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchesBranchDiffQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .branches(toValue(params2))
        .diff.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['diff']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryBranchesBranchDiffQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryBranchesBranchDiffQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .branches(toValue(params2))
          .diff.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>[0]
  >,
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{leftRef}/diff/{rightRef}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .refs(toValue(params2))
        .diff(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.repositories>['refs']>['diff']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryRefsLeftRefDiffRightRefQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .refs(toValue(params2))
          .diff(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryCommitsCommitIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['commits']>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/commits/{commitId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryCommitsCommitIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['commits']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryCommitsCommitIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .commits(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['commits']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['commits']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryCommitsCommitIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryCommitsCommitIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .commits(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsRefObjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryRefsRefObjectsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .refs(toValue(params2))
        .objects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryRefsRefObjectsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .refs(toValue(params2))
          .objects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHeadRepositoriesRepositoryRefsRefObjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getHeadRepositoriesRepositoryRefsRefObjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']
  >[0],
) {
  return {
    queryKey: computed(() => getHeadRepositoriesRepositoryRefsRefObjectsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .refs(toValue(params2))
        .objects.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['head']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadRepositoriesRepositoryRefsRefObjectsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHeadRepositoriesRepositoryRefsRefObjectsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .refs(toValue(params2))
          .objects.head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']>[0]
  >,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
        .staging.pmpu(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']>[0]
  >,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
        .staging.pmpu(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
      >['parts']
    >[0]
  >,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
        .staging.pmpu(toValue(params3))
        .parts(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
      >['parts']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.repositories>['branches']
                    >['staging']['pmpu']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
      >['parts']
    >[0]
  >,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
        .staging.pmpu(toValue(params3))
        .parts(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['pmpu']
      >['parts']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.repositories>['branches']
                    >['staging']['pmpu']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/staging/backing',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchStagingBackingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['staging']['backing']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .branches(toValue(params2))
        .staging.backing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryBranchesBranchStagingBackingQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .branches(toValue(params2))
          .staging.backing.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/import',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchImportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryBranchesBranchImportQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .branches(toValue(params2))
        .import.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['branches']>['import']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryBranchesBranchImportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryBranchesBranchImportQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .branches(toValue(params2))
          .import.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/branches/{branch}/objects/stage_allowed',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.repositories>['branches']
    >['objects']['stage_allowed']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .branches(toValue(params2))
        .objects.stage_allowed.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryBranchesBranchObjectsStageAllowedQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .branches(toValue(params2))
          .objects.stage_allowed.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects/stat',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsStatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryRefsRefObjectsStatQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .refs(toValue(params2))
        .objects.stat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['stat']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsStatQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryRefsRefObjectsStatQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .refs(toValue(params2))
          .objects.stat.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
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
        .repositories(toValue(params))
        .branches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['branches']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects/underlyingProperties',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.repositories>['refs']
    >['objects']['underlyingProperties']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .refs(toValue(params2))
        .objects.underlyingProperties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .refs(toValue(params2))
          .objects.underlyingProperties.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryRefsRefObjectsLsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/refs/{ref}/objects/ls',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryRefsRefObjectsLsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryRefsRefObjectsLsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .refs(toValue(params2))
        .objects.ls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['refs']>['objects']['ls']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryRefsRefObjectsLsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryRefsRefObjectsLsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .refs(toValue(params2))
          .objects.ls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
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
        .repositories(toValue(params))
        .refs(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['refs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['actions']['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/actions/runs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryActionsRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['actions']['runs']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryActionsRunsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .actions.runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryActionsRunsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryActionsRunsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .actions.runs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0]
  >,
) {
  return [
    'repositories',
    '/repositories/{repository}/actions/runs/{run_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryActionsRunsRunIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .actions.runs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryActionsRunsRunIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .actions.runs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/actions/runs/{run_id}/hooks',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .actions.runs(toValue(params2))
        .hooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>['actions']['runs']
                >['hooks']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.repositories>['actions']['runs']
                >['hooks']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryActionsRunsRunIdHooksQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .actions.runs(toValue(params2))
          .hooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']>[0]
  >,
) {
  return [
    'repositories',
    '/repositories/{repository}/actions/runs/{run_id}/hooks/{hook_run_id}/output',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']
    >['output']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .actions.runs(toValue(params2))
        .hooks(toValue(params3))
        .output.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['actions']['runs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['actions']['runs']>['hooks']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .actions.runs(toValue(params2))
          .hooks(toValue(params3))
          .output.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['metadata']['object']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/metadata/object/{type}/{object_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['metadata']['object']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .metadata.object(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['metadata']['object']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.repositories>['metadata']['object']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryMetadataObjectTypeObjectIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .metadata.object(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['metadata']['meta_range']>[0]
  >,
) {
  return [
    'repositories',
    '/repositories/{repository}/metadata/meta_range/{meta_range}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['metadata']['meta_range']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .metadata.meta_range(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['metadata']['meta_range']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['metadata']['meta_range']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryMetadataMetaRangeMetaRangeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .metadata.meta_range(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryMetadataRangeRangeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['metadata']['range']>[0]
  >,
) {
  return [
    'repositories',
    '/repositories/{repository}/metadata/range/{range}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryMetadataRangeRangeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['metadata']['range']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryMetadataRangeRangeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .metadata.range(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.repositories>['metadata']['range']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['metadata']['range']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryMetadataRangeRangeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryMetadataRangeRangeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .metadata.range(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryGcRulesSetAllowedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/gc/rules/set_allowed',
    toValue(params),
  ] as const
}

export function getRepositoriesRepositoryGcRulesSetAllowedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<
    ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryGcRulesSetAllowedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .gc.rules.set_allowed.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.repositories>['gc']['rules']['set_allowed']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryGcRulesSetAllowedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryGcRulesSetAllowedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .gc.rules.set_allowed.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryGcRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
) {
  return ['repositories', '/repositories/{repository}/gc/rules', toValue(params)] as const
}

export function getRepositoriesRepositoryGcRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['gc']['rules']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryGcRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .gc.rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['gc']['rules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryGcRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryGcRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .gc.rules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client
        .repositories(toValue(params))
        .gc.rules.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client
        .repositories(toValue(params))
        .gc.rules.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
        .repositories(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
        .repositories(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options: Parameters<
    ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'repositories',
    '/repositories/{repository}/gc/prepare_commits/status',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRepositoriesRepositoryGcPrepareCommitsStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options: Parameters<
    ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .gc.prepare_commits.status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.repositories>['gc']['prepare_commits']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRepositoriesRepositoryGcPrepareCommitsStatusQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .gc.prepare_commits.status.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
        .repositories(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/branch_protection/set_allowed',
    toValue(params),
  ] as const
}

export function getRepositoriesRepositoryBranchProtectionSetAllowedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<
    ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .branch_protection.set_allowed.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.repositories>['branch_protection']['set_allowed']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchProtectionSetAllowedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .branch_protection.set_allowed.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRepositoriesRepositoryBranchProtectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
) {
  return ['repositories', '/repositories/{repository}/branch_protection', toValue(params)] as const
}

export function getRepositoriesRepositoryBranchProtectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['branch_protection']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryBranchProtectionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .branch_protection.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['branch_protection']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryBranchProtectionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryBranchProtectionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .branch_protection.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
        .repositories(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.repositories>['branch_protection']['post']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
        .repositories(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.repositories>['branch_protection']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.repositories>['branch_protection']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.repositories>['branch_protection']['delete']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['pulls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['repositories', '/repositories/{repository}/pulls', toValue(params), keyArgs] as const
}

export function getRepositoriesRepositoryPullsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: Parameters<ReturnType<typeof client.repositories>['pulls']['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryPullsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .pulls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.repositories>['pulls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryPullsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryPullsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .pulls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>) {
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
      const { data, error } = await client.repositories(toValue(params)).pulls.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['pulls']>[0]>,
) {
  return [
    'repositories',
    '/repositories/{repository}/pulls/{pull_request}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRepositoriesRepositoryPullsPullRequestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['pulls']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRepositoriesRepositoryPullsPullRequestQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .repositories(toValue(params))
        .pulls(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['pulls']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRepositoriesRepositoryPullsPullRequestQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRepositoriesRepositoryPullsPullRequestQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .repositories(toValue(params))
          .pulls(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['pulls']>[0]>,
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
      const { data, error } = await client
        .repositories(toValue(params))
        .pulls(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['pulls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.repositories>['pulls']>['patch']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['pulls']>[0]>,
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
        .repositories(toValue(params))
        .pulls(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.repositories>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.repositories>['pulls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.repositories>['pulls']>['merge']['put']
              >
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
        { mutationFn?: unknown }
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

export function getHealthcheckQueryOptions(options?: Parameters<typeof client.healthcheck.get>[0]) {
  return {
    queryKey: getHealthcheckQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.healthcheck.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthcheck<
  TData = Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthcheck.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.healthcheck.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthcheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthcheckQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.healthcheck.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions(options?: Parameters<typeof client.config.get>[0]) {
  return {
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConfigVersionQueryKey() {
  return ['config', '/config/version'] as const
}

export function getConfigVersionQueryOptions(
  options?: Parameters<typeof client.config.version.get>[0],
) {
  return {
    queryKey: getConfigVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfigVersion<
  TData = Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.version.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.version.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConfigStorageQueryKey() {
  return ['config', '/config/storage'] as const
}

export function getConfigStorageQueryOptions(
  options?: Parameters<typeof client.config.storage.get>[0],
) {
  return {
    queryKey: getConfigStorageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfigStorage<
  TData = Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.storage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.storage.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigStorageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigStorageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.storage.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConfigGarbageCollectionQueryKey() {
  return ['config', '/config/garbage-collection'] as const
}

export function getConfigGarbageCollectionQueryOptions(
  options?: Parameters<(typeof client.config)['garbage-collection']['get']>[0],
) {
  return {
    queryKey: getConfigGarbageCollectionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config['garbage-collection'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.config)['garbage-collection']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConfigGarbageCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.config)['garbage-collection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigGarbageCollectionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config['garbage-collection'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.statistics.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.statistics.post>[0]
            options?: Parameters<typeof client.statistics.post>[1]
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

export function getUsageReportSummaryQueryOptions(
  options?: Parameters<(typeof client)['usage-report']['summary']['get']>[0],
) {
  return {
    queryKey: getUsageReportSummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['usage-report'].summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['usage-report']['summary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsageReportSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['usage-report']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsageReportSummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['usage-report'].summary.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
