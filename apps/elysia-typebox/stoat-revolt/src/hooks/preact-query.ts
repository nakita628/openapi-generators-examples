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

export function getBotsKey() {
  return ['bots'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getCustomKey() {
  return ['custom'] as const
}

export function getInvitesKey() {
  return ['invites'] as const
}

export function getOnboardKey() {
  return ['onboard'] as const
}

export function getPolicyKey() {
  return ['policy'] as const
}

export function getPushKey() {
  return ['push'] as const
}

export function getSafetyKey() {
  return ['safety'] as const
}

export function getServersKey() {
  return ['servers'] as const
}

export function getSyncKey() {
  return ['sync'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersMeQueryKey() {
  return ['users', '/users/@me'] as const
}

export function getUsersMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users)['@me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.users)['@me']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.users)['@me']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.users)['@me']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeQueryKey>
  >({
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users['@me'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users)['@me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.users)['@me']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.users)['@me']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users)['@me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersMe<
  TData = Extract<
    Awaited<ReturnType<(typeof client.users)['@me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.users)['@me']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.users)['@me']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.users)['@me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersTargetQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{target}', params] as const
}

export function getUsersTargetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersTargetQueryKey>
  >({
    queryKey: getUsersTargetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersTargetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersTargetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchUsersTargetMutationKey() {
  return ['users', '/users/{target}', 'PATCH'] as const
}

export function getPatchUsersTargetMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersTarget<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersTargetMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersTargetFlagsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{target}/flags', params] as const
}

export function getUsersTargetFlagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['flags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['flags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['flags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['flags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersTargetFlagsQueryKey>
  >({
    queryKey: getUsersTargetFlagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .flags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersTargetFlags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['flags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['flags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['flags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetFlagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['flags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersTargetFlagsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersTargetFlags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['flags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['flags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['flags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetFlagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['flags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersTargetFlagsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchUsersMeUsernameMutationKey() {
  return ['users', '/users/@me/username', 'PATCH'] as const
}

export function getPatchUsersMeUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['@me']['username']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users)['@me']['username']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.users)['@me']['username']['patch']>[0]
      options?: Parameters<(typeof client.users)['@me']['username']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersMeUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users['@me'].username.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersMeUsername<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['@me']['username']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users)['@me']['username']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.users)['@me']['username']['patch']>[0]
          options?: Parameters<(typeof client.users)['@me']['username']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersMeUsernameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersTargetDefaultAvatarQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{target}/default_avatar', params] as const
}

export function getUsersTargetDefaultAvatarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['default_avatar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['default_avatar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['default_avatar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['default_avatar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersTargetDefaultAvatarQueryKey>
  >({
    queryKey: getUsersTargetDefaultAvatarQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .default_avatar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersTargetDefaultAvatar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['default_avatar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['default_avatar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['default_avatar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetDefaultAvatarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['default_avatar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersTargetDefaultAvatarQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersTargetDefaultAvatar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['default_avatar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['default_avatar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['default_avatar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetDefaultAvatarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['default_avatar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersTargetDefaultAvatarQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersTargetProfileQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{target}/profile', params] as const
}

export function getUsersTargetProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['profile']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['profile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersTargetProfileQueryKey>
  >({
    queryKey: getUsersTargetProfileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .profile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersTargetProfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['profile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersTargetProfileQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersTargetProfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['profile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['profile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['profile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersTargetProfileQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersDmsQueryKey() {
  return ['users', '/users/dms'] as const
}

export function getUsersDmsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.dms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.dms.get>>['error'], null>,
>(options?: Parameters<typeof client.users.dms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.dms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersDmsQueryKey>
  >({
    queryKey: getUsersDmsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.dms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersDms<
  TData = Extract<Awaited<ReturnType<typeof client.users.dms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.dms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.dms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersDmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.dms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersDmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersDms<
  TData = Extract<Awaited<ReturnType<typeof client.users.dms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.dms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.dms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersDmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.dms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersDmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersTargetDmQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{target}/dm', params] as const
}

export function getUsersTargetDmQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['dm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['dm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['dm']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['dm']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersTargetDmQueryKey>
  >({
    queryKey: getUsersTargetDmQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .dm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersTargetDm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['dm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['dm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['dm']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetDmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['dm']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersTargetDmQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersTargetDm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['dm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['dm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['dm']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetDmQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['dm']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersTargetDmQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersTargetMutualQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{target}/mutual', params] as const
}

export function getUsersTargetMutualQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mutual']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mutual']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['mutual']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['mutual']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersTargetMutualQueryKey>
  >({
    queryKey: getUsersTargetMutualQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .mutual.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersTargetMutual<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mutual']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mutual']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mutual']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetMutualQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['mutual']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersTargetMutualQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersTargetMutual<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mutual']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mutual']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mutual']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTargetMutualQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['mutual']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersTargetMutualQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUsersTargetFriendMutationKey() {
  return ['users', '/users/{target}/friend', 'PUT'] as const
}

export function getPutUsersTargetFriendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friend']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['friend']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['friend']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['friend']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersTargetFriendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).friend.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersTargetFriend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friend']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['friend']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['friend']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['friend']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersTargetFriendMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersTargetFriendMutationKey() {
  return ['users', '/users/{target}/friend', 'DELETE'] as const
}

export function getDeleteUsersTargetFriendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friend']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['friend']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['friend']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['friend']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersTargetFriendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).friend.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersTargetFriend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friend']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['friend']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['friend']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['friend']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersTargetFriendMutationOptions<TError, TOnMutateResult>(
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

export function getPutUsersTargetBlockMutationKey() {
  return ['users', '/users/{target}/block', 'PUT'] as const
}

export function getPutUsersTargetBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['block']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['block']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['block']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['block']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersTargetBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).block.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersTargetBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['block']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['block']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['block']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['block']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersTargetBlockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersTargetBlockMutationKey() {
  return ['users', '/users/{target}/block', 'DELETE'] as const
}

export function getDeleteUsersTargetBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['block']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['block']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['block']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['block']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersTargetBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).block.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersTargetBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['block']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['block']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['block']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['block']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersTargetBlockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersFriendMutationKey() {
  return ['users', '/users/friend', 'POST'] as const
}

export function getPostUsersFriendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.friend.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.friend.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.friend.post>[0]
      options?: Parameters<typeof client.users.friend.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersFriendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.friend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersFriend<
  TError = Exclude<Awaited<ReturnType<typeof client.users.friend.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.friend.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.friend.post>[0]
          options?: Parameters<typeof client.users.friend.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersFriendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBotsCreateMutationKey() {
  return ['bots', '/bots/create', 'POST'] as const
}

export function getPostBotsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bots.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bots.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bots.create.post>[0]
      options?: Parameters<typeof client.bots.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.bots.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bots.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bots.create.post>[0]
          options?: Parameters<typeof client.bots.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsTargetInviteQueryKey(params: Parameters<typeof client.bots>[0]) {
  return ['bots', '/bots/{target}/invite', params] as const
}

export function getBotsTargetInviteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: Parameters<ReturnType<typeof client.bots>['invite']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsTargetInviteQueryKey>
  >({
    queryKey: getBotsTargetInviteQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .invite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsTargetInvite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsTargetInviteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['invite']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBotsTargetInviteQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBotsTargetInvite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsTargetInviteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['invite']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBotsTargetInviteQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBotsTargetInviteMutationKey() {
  return ['bots', '/bots/{target}/invite', 'POST'] as const
}

export function getPostBotsTargetInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bots>['invite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBotsTargetInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBotsTargetInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['invite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bots>['invite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['invite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBotsTargetInviteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsBotIdQueryKey(params: Parameters<typeof client.bots>[0]) {
  return ['bots', '/bots/{bot_id}', params] as const
}

export function getBotsBotIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bots>[0],
  options?: Parameters<ReturnType<typeof client.bots>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotIdQueryKey>
  >({
    queryKey: getBotsBotIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBotsBotIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBotsBotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBotsBotIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteBotsBotIdMutationKey() {
  return ['bots', '/bots/{bot_id}', 'DELETE'] as const
}

export function getDeleteBotsBotIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bots>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsBotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bots>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotsBotIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBotsBotIdMutationKey() {
  return ['bots', '/bots/{bot_id}', 'PATCH'] as const
}

export function getPatchBotsBotIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bots>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bots>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBotsBotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBotsBotId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bots>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bots>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBotsBotIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBotsMeQueryKey() {
  return ['bots', '/bots/@me'] as const
}

export function getBotsMeQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client.bots)['@me']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.bots)['@me']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.bots)['@me']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.bots)['@me']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBotsMeQueryKey>
  >({
    queryKey: getBotsMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bots['@me'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBotsMe<
  TData = Extract<Awaited<ReturnType<(typeof client.bots)['@me']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.bots)['@me']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.bots)['@me']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBotsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.bots)['@me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBotsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBotsMe<
  TData = Extract<Awaited<ReturnType<(typeof client.bots)['@me']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.bots)['@me']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client.bots)['@me']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBotsMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.bots)['@me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBotsMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBotsBotIdDiscoverQueryKey(params: Parameters<typeof client.bots>[0]) {
  return ['bots', '/bots/{bot_id}/discover', params] as const
}

export function getBotsBotIdDiscoverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: Parameters<ReturnType<typeof client.bots>['discover']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBotsBotIdDiscoverQueryKey>
  >({
    queryKey: getBotsBotIdDiscoverQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bots(params)
        .discover.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBotsBotIdDiscover<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdDiscoverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['discover']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBotsBotIdDiscoverQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBotsBotIdDiscover<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBotsBotIdDiscoverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bots>['discover']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBotsBotIdDiscoverQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBotsBotIdDiscoverMutationKey() {
  return ['bots', '/bots/{bot_id}/discover', 'PUT'] as const
}

export function getPutBotsBotIdDiscoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bots>['discover']['put']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['discover']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBotsBotIdDiscoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).discover.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBotsBotIdDiscover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bots>['discover']['put']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['discover']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBotsBotIdDiscoverMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBotsBotIdDiscoverMutationKey() {
  return ['bots', '/bots/{bot_id}/discover', 'DELETE'] as const
}

export function getDeleteBotsBotIdDiscoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bots>['discover']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bots>['discover']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBotsBotIdDiscoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bots(params).discover.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBotsBotIdDiscover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bots>['discover']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bots>['discover']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.bots>['discover']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBotsBotIdDiscoverMutationOptions<TError, TOnMutateResult>(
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

export function getPutChannelsTargetAckMessageMutationKey() {
  return ['channels', '/channels/{target}/ack/{message}', 'PUT'] as const
}

export function getPutChannelsTargetAckMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['ack']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['ack']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['ack']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['ack']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['ack']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsTargetAckMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).ack(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsTargetAckMessage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['ack']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['ack']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['ack']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.channels>['ack']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.channels>['ack']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelsTargetAckMessageMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getChannelsTargetQueryKey(params: Parameters<typeof client.channels>[0]) {
  return ['channels', '/channels/{target}', params] as const
}

export function getChannelsTargetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsTargetQueryKey>
  >({
    queryKey: getChannelsTargetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChannelsTargetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannelsTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChannelsTargetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteChannelsTargetMutationKey() {
  return ['channels', '/channels/{target}', 'DELETE'] as const
}

export function getDeleteChannelsTargetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsTarget<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChannelsTargetMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchChannelsTargetMutationKey() {
  return ['channels', '/channels/{target}', 'PATCH'] as const
}

export function getPatchChannelsTargetMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChannelsTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChannelsTarget<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchChannelsTargetMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChannelsTargetMembersQueryKey(params: Parameters<typeof client.channels>[0]) {
  return ['channels', '/channels/{target}/members', params] as const
}

export function getChannelsTargetMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsTargetMembersQueryKey>
  >({
    queryKey: getChannelsTargetMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsTargetMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsTargetMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsTargetMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsTargetMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsTargetMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsTargetMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChannelsTargetInvitesMutationKey() {
  return ['channels', '/channels/{target}/invites', 'POST'] as const
}

export function getPostChannelsTargetInvitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['invites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['invites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['invites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTargetInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTargetInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['invites']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['invites']['post']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['invites']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsTargetInvitesMutationOptions<TError, TOnMutateResult>(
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

export function getChannelsTargetMessagesQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{target}/messages', params, keyArgs] as const
}

export function getChannelsTargetMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsTargetMessagesQueryKey>
  >({
    queryKey: getChannelsTargetMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsTargetMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsTargetMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsTargetMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsTargetMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsTargetMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsTargetMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChannelsTargetMessagesMutationKey() {
  return ['channels', '/channels/{target}/messages', 'POST'] as const
}

export function getPostChannelsTargetMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTargetMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTargetMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['messages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsTargetMessagesMutationOptions<TError, TOnMutateResult>(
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

export function getPostChannelsTargetSearchMutationKey() {
  return ['channels', '/channels/{target}/search', 'POST'] as const
}

export function getPostChannelsTargetSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['search']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTargetSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTargetSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['search']['post']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsTargetSearchMutationOptions<TError, TOnMutateResult>(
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

export function getPostChannelsTargetMessagesMsgPinMutationKey() {
  return ['channels', '/channels/{target}/messages/{msg}/pin', 'POST'] as const
}

export function getPostChannelsTargetMessagesMsgPinMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTargetMessagesMsgPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .messages(params2)
        .pin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTargetMessagesMsgPin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['post']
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
  const mutationDefaults = getPostChannelsTargetMessagesMsgPinMutationOptions<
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

export function getDeleteChannelsTargetMessagesMsgPinMutationKey() {
  return ['channels', '/channels/{target}/messages/{msg}/pin', 'DELETE'] as const
}

export function getDeleteChannelsTargetMessagesMsgPinMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsTargetMessagesMsgPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .messages(params2)
        .pin.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsTargetMessagesMsgPin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['messages']>['pin']['delete']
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
  const mutationDefaults = getDeleteChannelsTargetMessagesMsgPinMutationOptions<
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

export function getChannelsTargetMessagesMsgQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
) {
  return ['channels', '/channels/{target}/messages/{msg}', params, params2] as const
}

export function getChannelsTargetMessagesMsgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsTargetMessagesMsgQueryKey>
  >({
    queryKey: getChannelsTargetMessagesMsgQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .messages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsTargetMessagesMsg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsTargetMessagesMsgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsTargetMessagesMsgQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsTargetMessagesMsg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsTargetMessagesMsgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsTargetMessagesMsgQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteChannelsTargetMessagesMsgMutationKey() {
  return ['channels', '/channels/{target}/messages/{msg}', 'DELETE'] as const
}

export function getDeleteChannelsTargetMessagesMsgMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsTargetMessagesMsgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).messages(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsTargetMessagesMsg<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['messages']>['delete']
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
  const mutationDefaults = getDeleteChannelsTargetMessagesMsgMutationOptions<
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

export function getPatchChannelsTargetMessagesMsgMutationKey() {
  return ['channels', '/channels/{target}/messages/{msg}', 'PATCH'] as const
}

export function getPatchChannelsTargetMessagesMsgMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChannelsTargetMessagesMsgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).messages(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChannelsTargetMessagesMsg<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['messages']>['patch']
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
  const mutationDefaults = getPatchChannelsTargetMessagesMsgMutationOptions<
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

export function getDeleteChannelsTargetMessagesBulkMutationKey() {
  return ['channels', '/channels/{target}/messages/bulk', 'DELETE'] as const
}

export function getDeleteChannelsTargetMessagesBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['bulk']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['bulk']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['messages']['bulk']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['messages']['bulk']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsTargetMessagesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).messages.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsTargetMessagesBulk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['bulk']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['bulk']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['messages']['bulk']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['messages']['bulk']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChannelsTargetMessagesBulkMutationOptions<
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

export function getPostChannelsCreateMutationKey() {
  return ['channels', '/channels/create', 'POST'] as const
}

export function getPostChannelsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.create.post>[0]
      options?: Parameters<typeof client.channels.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channels.create.post>[0]
          options?: Parameters<typeof client.channels.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutChannelsGroupIdRecipientsMemberIdMutationKey() {
  return ['channels', '/channels/{group_id}/recipients/{member_id}', 'PUT'] as const
}

export function getPutChannelsGroupIdRecipientsMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['recipients']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['recipients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['recipients']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['recipients']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['recipients']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsGroupIdRecipientsMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).recipients(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsGroupIdRecipientsMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['recipients']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['recipients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['recipients']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.channels>['recipients']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['recipients']>['put']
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
  const mutationDefaults = getPutChannelsGroupIdRecipientsMemberIdMutationOptions<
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

export function getDeleteChannelsGroupIdRecipientsMemberIdMutationKey() {
  return ['channels', '/channels/{group_id}/recipients/{member_id}', 'DELETE'] as const
}

export function getDeleteChannelsGroupIdRecipientsMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['recipients']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['recipients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['recipients']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['recipients']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['recipients']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsGroupIdRecipientsMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .recipients(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsGroupIdRecipientsMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['recipients']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['recipients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.channels>['recipients']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['recipients']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['recipients']>['delete']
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
  const mutationDefaults = getDeleteChannelsGroupIdRecipientsMemberIdMutationOptions<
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

export function getPostChannelsTargetJoinCallMutationKey() {
  return ['channels', '/channels/{target}/join_call', 'POST'] as const
}

export function getPostChannelsTargetJoinCallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['join_call']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['join_call']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['join_call']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['join_call']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsTargetJoinCallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).join_call.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsTargetJoinCall<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['join_call']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['join_call']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['join_call']['post']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['join_call']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsTargetJoinCallMutationOptions<TError, TOnMutateResult>(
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

export function getPutChannelsTargetEndRingTargetUserMutationKey() {
  return ['channels', '/channels/{target}/end_ring/{target_user}', 'PUT'] as const
}

export function getPutChannelsTargetEndRingTargetUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['end_ring']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['end_ring']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['end_ring']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['end_ring']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['end_ring']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsTargetEndRingTargetUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).end_ring(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsTargetEndRingTargetUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['end_ring']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['end_ring']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['end_ring']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.channels>['end_ring']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.channels>['end_ring']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelsTargetEndRingTargetUserMutationOptions<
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

export function getPutChannelsTargetPermissionsRoleIdMutationKey() {
  return ['channels', '/channels/{target}/permissions/{role_id}', 'PUT'] as const
}

export function getPutChannelsTargetPermissionsRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['permissions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['permissions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['permissions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>['permissions']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['permissions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsTargetPermissionsRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).permissions(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsTargetPermissionsRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['permissions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['permissions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['permissions']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.channels>['permissions']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['permissions']>['put']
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
  const mutationDefaults = getPutChannelsTargetPermissionsRoleIdMutationOptions<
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

export function getPutChannelsTargetPermissionsDefaultMutationKey() {
  return ['channels', '/channels/{target}/permissions/default', 'PUT'] as const
}

export function getPutChannelsTargetPermissionsDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.channels>['permissions']['default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['permissions']['default']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['permissions']['default']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['permissions']['default']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsTargetPermissionsDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).permissions.default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsTargetPermissionsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.channels>['permissions']['default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['permissions']['default']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['permissions']['default']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.channels>['permissions']['default']['put']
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
  const mutationDefaults = getPutChannelsTargetPermissionsDefaultMutationOptions<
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

export function getPutChannelsTargetMessagesMsgReactionsEmojiMutationKey() {
  return ['channels', '/channels/{target}/messages/{msg}/reactions/{emoji}', 'PUT'] as const
}

export function getPutChannelsTargetMessagesMsgReactionsEmojiMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsTargetMessagesMsgReactionsEmojiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .messages(params2)
        .reactions(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsTargetMessagesMsgReactionsEmoji<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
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
  const mutationDefaults = getPutChannelsTargetMessagesMsgReactionsEmojiMutationOptions<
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

export function getDeleteChannelsTargetMessagesMsgReactionsEmojiMutationKey() {
  return ['channels', '/channels/{target}/messages/{msg}/reactions/{emoji}', 'DELETE'] as const
}

export function getDeleteChannelsTargetMessagesMsgReactionsEmojiMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsTargetMessagesMsgReactionsEmojiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .messages(params2)
        .reactions(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsTargetMessagesMsgReactionsEmoji<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']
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
  const mutationDefaults = getDeleteChannelsTargetMessagesMsgReactionsEmojiMutationOptions<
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

export function getDeleteChannelsTargetMessagesMsgReactionsMutationKey() {
  return ['channels', '/channels/{target}/messages/{msg}/reactions', 'DELETE'] as const
}

export function getDeleteChannelsTargetMessagesMsgReactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsTargetMessagesMsgReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .messages(params2)
        .reactions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsTargetMessagesMsgReactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['messages']>['reactions']['delete']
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
  const mutationDefaults = getDeleteChannelsTargetMessagesMsgReactionsMutationOptions<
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

export function getChannelsChannelIdWebhooksQueryKey(
  params: Parameters<typeof client.channels>[0],
) {
  return ['channels', '/channels/{channel_id}/webhooks', params] as const
}

export function getChannelsChannelIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelIdWebhooksQueryKey>
  >({
    queryKey: getChannelsChannelIdWebhooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChannelsChannelIdWebhooksMutationKey() {
  return ['channels', '/channels/{channel_id}/webhooks', 'POST'] as const
}

export function getPostChannelsChannelIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsChannelIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['webhooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsChannelIdWebhooksMutationOptions<TError, TOnMutateResult>(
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

export function getPostServersCreateMutationKey() {
  return ['servers', '/servers/create', 'POST'] as const
}

export function getPostServersCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.servers.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.servers.create.post>[0]
      options?: Parameters<typeof client.servers.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.servers.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.servers.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.servers.create.post>[0]
          options?: Parameters<typeof client.servers.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getServersTargetQueryKey(
  params: Parameters<typeof client.servers>[0],
  options?: Parameters<ReturnType<typeof client.servers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['servers', '/servers/{target}', params, keyArgs] as const
}

export function getServersTargetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.servers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.servers>[0],
  options?: Parameters<ReturnType<typeof client.servers>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.servers>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServersTargetQueryKey>
  >({
    queryKey: getServersTargetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .servers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.servers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServersTargetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServersTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.servers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServersTargetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteServersTargetMutationKey() {
  return ['servers', '/servers/{target}', 'DELETE'] as const
}

export function getDeleteServersTargetMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.servers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.servers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.servers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServersTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServersTarget<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.servers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.servers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.servers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteServersTargetMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchServersTargetMutationKey() {
  return ['servers', '/servers/{target}', 'PATCH'] as const
}

export function getPatchServersTargetMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.servers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.servers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.servers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchServersTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchServersTarget<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.servers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.servers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.servers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchServersTargetMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutServersTargetAckMutationKey() {
  return ['servers', '/servers/{target}/ack', 'PUT'] as const
}

export function getPutServersTargetAckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['ack']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['ack']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.servers>['ack']['put']>[0]
      options?: Parameters<ReturnType<typeof client.servers>['ack']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServersTargetAckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).ack.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServersTargetAck<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['ack']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['ack']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.servers>['ack']['put']>[0]
          options?: Parameters<ReturnType<typeof client.servers>['ack']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServersTargetAckMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostServersServerChannelsMutationKey() {
  return ['servers', '/servers/{server}/channels', 'POST'] as const
}

export function getPostServersServerChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['channels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.servers>['channels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.servers>['channels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersServerChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersServerChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['channels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.servers>['channels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.servers>['channels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersServerChannelsMutationOptions<TError, TOnMutateResult>(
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

export function getServersTargetMembersQueryKey(
  params: Parameters<typeof client.servers>[0],
  options?: Parameters<ReturnType<typeof client.servers>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['servers', '/servers/{target}/members', params, keyArgs] as const
}

export function getServersTargetMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: Parameters<ReturnType<typeof client.servers>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersTargetMembersQueryKey>
  >({
    queryKey: getServersTargetMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .servers(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersTargetMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServersTargetMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersTargetMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServersTargetMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServersServerIdMembersMemberIdQueryKey(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['servers', '/servers/{server_id}/members/{member_id}', params, params2, keyArgs] as const
}

export function getServersServerIdMembersMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersServerIdMembersMemberIdQueryKey>
  >({
    queryKey: getServersServerIdMembersMemberIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .servers(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersServerIdMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['members']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersServerIdMembersMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServersServerIdMembersMemberIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersServerIdMembersMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['members']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersServerIdMembersMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServersServerIdMembersMemberIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteServersServerIdMembersMemberIdMutationKey() {
  return ['servers', '/servers/{server_id}/members/{member_id}', 'DELETE'] as const
}

export function getDeleteServersServerIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServersServerIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServersServerIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.servers>['members']>['delete']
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
  const mutationDefaults = getDeleteServersServerIdMembersMemberIdMutationOptions<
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

export function getPatchServersServerIdMembersMemberIdMutationKey() {
  return ['servers', '/servers/{server_id}/members/{member_id}', 'PATCH'] as const
}

export function getPatchServersServerIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchServersServerIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).members(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchServersServerIdMembersMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['members']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.servers>['members']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchServersServerIdMembersMemberIdMutationOptions<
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

export function getServersTargetMembersExperimentalQueryQueryKey(
  params: Parameters<typeof client.servers>[0],
  options: Parameters<ReturnType<typeof client.servers>['members_experimental_query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['servers', '/servers/{target}/members_experimental_query', params, keyArgs] as const
}

export function getServersTargetMembersExperimentalQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['members_experimental_query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.servers>['members_experimental_query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options: Parameters<ReturnType<typeof client.servers>['members_experimental_query']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['members_experimental_query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersTargetMembersExperimentalQueryQueryKey>
  >({
    queryKey: getServersTargetMembersExperimentalQueryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .servers(params)
        .members_experimental_query.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersTargetMembersExperimentalQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['members_experimental_query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.servers>['members_experimental_query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.servers>['members_experimental_query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetMembersExperimentalQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.servers>['members_experimental_query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getServersTargetMembersExperimentalQueryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersTargetMembersExperimentalQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['members_experimental_query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.servers>['members_experimental_query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.servers>['members_experimental_query']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetMembersExperimentalQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.servers>['members_experimental_query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getServersTargetMembersExperimentalQueryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutServersServerBansTargetMutationKey() {
  return ['servers', '/servers/{server}/bans/{target}', 'PUT'] as const
}

export function getPutServersServerBansTargetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['bans']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['bans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['bans']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.servers>['bans']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.servers>['bans']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServersServerBansTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).bans(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServersServerBansTarget<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['bans']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['bans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['bans']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.servers>['bans']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.servers>['bans']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServersServerBansTargetMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteServersServerBansTargetMutationKey() {
  return ['servers', '/servers/{server}/bans/{target}', 'DELETE'] as const
}

export function getDeleteServersServerBansTargetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['bans']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['bans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['bans']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.servers>['bans']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.servers>['bans']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServersServerBansTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).bans(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServersServerBansTarget<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['bans']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['bans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['bans']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.servers>['bans']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.servers>['bans']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteServersServerBansTargetMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getServersTargetBansQueryKey(params: Parameters<typeof client.servers>[0]) {
  return ['servers', '/servers/{target}/bans', params] as const
}

export function getServersTargetBansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['bans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['bans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: Parameters<ReturnType<typeof client.servers>['bans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['bans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersTargetBansQueryKey>
  >({
    queryKey: getServersTargetBansQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .servers(params)
        .bans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersTargetBans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['bans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['bans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['bans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetBansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['bans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServersTargetBansQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServersTargetBans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['bans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['bans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['bans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetBansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['bans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServersTargetBansQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServersTargetInvitesQueryKey(params: Parameters<typeof client.servers>[0]) {
  return ['servers', '/servers/{target}/invites', params] as const
}

export function getServersTargetInvitesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: Parameters<ReturnType<typeof client.servers>['invites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['invites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersTargetInvitesQueryKey>
  >({
    queryKey: getServersTargetInvitesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .servers(params)
        .invites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersTargetInvites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['invites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['invites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServersTargetInvitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersTargetInvites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['invites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['invites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['invites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServersTargetInvitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostServersTargetRolesMutationKey() {
  return ['servers', '/servers/{target}/roles', 'POST'] as const
}

export function getPostServersTargetRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.servers>['roles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.servers>['roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServersTargetRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServersTargetRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.servers>['roles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.servers>['roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServersTargetRolesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getServersTargetRolesRoleIdQueryKey(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['roles']>[0],
) {
  return ['servers', '/servers/{target}/roles/{role_id}', params, params2] as const
}

export function getServersTargetRolesRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersTargetRolesRoleIdQueryKey>
  >({
    queryKey: getServersTargetRolesRoleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .servers(params)
        .roles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersTargetRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServersTargetRolesRoleIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersTargetRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServersTargetRolesRoleIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteServersTargetRolesRoleIdMutationKey() {
  return ['servers', '/servers/{target}/roles/{role_id}', 'DELETE'] as const
}

export function getDeleteServersTargetRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServersTargetRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).roles(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServersTargetRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteServersTargetRolesRoleIdMutationOptions<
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

export function getPatchServersTargetRolesRoleIdMutationKey() {
  return ['servers', '/servers/{target}/roles/{role_id}', 'PATCH'] as const
}

export function getPatchServersTargetRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchServersTargetRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).roles(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchServersTargetRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['roles']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.servers>['roles']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchServersTargetRolesRoleIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPutServersTargetPermissionsRoleIdMutationKey() {
  return ['servers', '/servers/{target}/permissions/{role_id}', 'PUT'] as const
}

export function getPutServersTargetPermissionsRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.servers>['permissions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['permissions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['permissions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.servers>['permissions']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.servers>['permissions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServersTargetPermissionsRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).permissions(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServersTargetPermissionsRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.servers>['permissions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  params2: Parameters<ReturnType<typeof client.servers>['permissions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.servers>['permissions']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.servers>['permissions']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.servers>['permissions']>['put']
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
  const mutationDefaults = getPutServersTargetPermissionsRoleIdMutationOptions<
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

export function getPutServersTargetPermissionsDefaultMutationKey() {
  return ['servers', '/servers/{target}/permissions/default', 'PUT'] as const
}

export function getPutServersTargetPermissionsDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.servers>['permissions']['default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['permissions']['default']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.servers>['permissions']['default']['put']>[0]
      options?: Parameters<ReturnType<typeof client.servers>['permissions']['default']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServersTargetPermissionsDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).permissions.default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServersTargetPermissionsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.servers>['permissions']['default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['permissions']['default']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.servers>['permissions']['default']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.servers>['permissions']['default']['put']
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
  const mutationDefaults = getPutServersTargetPermissionsDefaultMutationOptions<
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

export function getServersTargetEmojisQueryKey(params: Parameters<typeof client.servers>[0]) {
  return ['servers', '/servers/{target}/emojis', params] as const
}

export function getServersTargetEmojisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['emojis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['emojis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: Parameters<ReturnType<typeof client.servers>['emojis']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['emojis']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersTargetEmojisQueryKey>
  >({
    queryKey: getServersTargetEmojisQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .servers(params)
        .emojis.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersTargetEmojis<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['emojis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['emojis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['emojis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetEmojisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['emojis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServersTargetEmojisQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersTargetEmojis<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['emojis']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['emojis']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['emojis']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetEmojisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['emojis']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServersTargetEmojisQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchServersTargetRolesRanksMutationKey() {
  return ['servers', '/servers/{target}/roles/ranks', 'PATCH'] as const
}

export function getPatchServersTargetRolesRanksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['roles']['ranks']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['roles']['ranks']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.servers>['roles']['ranks']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.servers>['roles']['ranks']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchServersTargetRolesRanksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).roles.ranks.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchServersTargetRolesRanks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['roles']['ranks']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['roles']['ranks']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.servers>['roles']['ranks']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.servers>['roles']['ranks']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchServersTargetRolesRanksMutationOptions<TError, TOnMutateResult>(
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

export function getServersTargetAuditLogsQueryKey(
  params: Parameters<typeof client.servers>[0],
  options?: Parameters<ReturnType<typeof client.servers>['audit_logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['servers', '/servers/{target}/audit_logs', params, keyArgs] as const
}

export function getServersTargetAuditLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['audit_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['audit_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: Parameters<ReturnType<typeof client.servers>['audit_logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['audit_logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersTargetAuditLogsQueryKey>
  >({
    queryKey: getServersTargetAuditLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .servers(params)
        .audit_logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersTargetAuditLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['audit_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['audit_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['audit_logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['audit_logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServersTargetAuditLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersTargetAuditLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['audit_logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['audit_logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['audit_logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersTargetAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['audit_logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServersTargetAuditLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getServersServerDiscoverQueryKey(params: Parameters<typeof client.servers>[0]) {
  return ['servers', '/servers/{server}/discover', params] as const
}

export function getServersServerDiscoverQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: Parameters<ReturnType<typeof client.servers>['discover']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServersServerDiscoverQueryKey>
  >({
    queryKey: getServersServerDiscoverQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .servers(params)
        .discover.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useServersServerDiscover<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersServerDiscoverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['discover']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getServersServerDiscoverQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseServersServerDiscover<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServersServerDiscoverQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.servers>['discover']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getServersServerDiscoverQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutServersServerDiscoverMutationKey() {
  return ['servers', '/servers/{server}/discover', 'PUT'] as const
}

export function getPutServersServerDiscoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.servers>['discover']['put']>[0]
      options?: Parameters<ReturnType<typeof client.servers>['discover']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServersServerDiscoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).discover.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutServersServerDiscover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.servers>['discover']['put']>[0]
          options?: Parameters<ReturnType<typeof client.servers>['discover']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutServersServerDiscoverMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteServersServerDiscoverMutationKey() {
  return ['servers', '/servers/{server}/discover', 'DELETE'] as const
}

export function getDeleteServersServerDiscoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.servers>['discover']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.servers>['discover']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServersServerDiscoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.servers(params).discover.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServersServerDiscover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.servers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.servers>['discover']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.servers>['discover']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.servers>['discover']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteServersServerDiscoverMutationOptions<TError, TOnMutateResult>(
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

export function getInvitesTargetQueryKey(params: Parameters<typeof client.invites>[0]) {
  return ['invites', '/invites/{target}', params] as const
}

export function getInvitesTargetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invites>[0],
  options?: Parameters<ReturnType<typeof client.invites>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitesTargetQueryKey>
  >({
    queryKey: getInvitesTargetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .invites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInvitesTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvitesTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitesTargetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitesTarget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvitesTargetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitesTargetQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInvitesTargetMutationKey() {
  return ['invites', '/invites/{target}', 'POST'] as const
}

export function getPostInvitesTargetMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invites>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invites>['post']>[0]
      options?: Parameters<ReturnType<typeof client.invites>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitesTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invites(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitesTarget<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invites>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invites>['post']>[0]
          options?: Parameters<ReturnType<typeof client.invites>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitesTargetMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInvitesTargetMutationKey() {
  return ['invites', '/invites/{target}', 'DELETE'] as const
}

export function getDeleteInvitesTargetMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.invites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInvitesTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInvitesTarget<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invites>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invites>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.invites>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInvitesTargetMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomEmojiEmojiIdQueryKey(params: Parameters<typeof client.custom.emoji>[0]) {
  return ['custom', '/custom/emoji/{emoji_id}', params] as const
}

export function getCustomEmojiEmojiIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom.emoji>[0],
  options?: Parameters<ReturnType<typeof client.custom.emoji>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomEmojiEmojiIdQueryKey>
  >({
    queryKey: getCustomEmojiEmojiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.custom
        .emoji(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomEmojiEmojiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom.emoji>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomEmojiEmojiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom.emoji>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomEmojiEmojiIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomEmojiEmojiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom.emoji>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomEmojiEmojiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom.emoji>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomEmojiEmojiIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCustomEmojiEmojiIdMutationKey() {
  return ['custom', '/custom/emoji/{emoji_id}', 'PUT'] as const
}

export function getPutCustomEmojiEmojiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom.emoji>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom.emoji>['put']>[0]
      options?: Parameters<ReturnType<typeof client.custom.emoji>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomEmojiEmojiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom.emoji(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomEmojiEmojiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom.emoji>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.custom.emoji>['put']>[0]
          options?: Parameters<ReturnType<typeof client.custom.emoji>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomEmojiEmojiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCustomEmojiEmojiIdMutationKey() {
  return ['custom', '/custom/emoji/{emoji_id}', 'DELETE'] as const
}

export function getDeleteCustomEmojiEmojiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom.emoji>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.custom.emoji>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.custom.emoji>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomEmojiEmojiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom.emoji(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomEmojiEmojiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom.emoji>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.custom.emoji>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.custom.emoji>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomEmojiEmojiIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCustomEmojiEmojiIdMutationKey() {
  return ['custom', '/custom/emoji/{emoji_id}', 'PATCH'] as const
}

export function getPatchCustomEmojiEmojiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom.emoji>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom.emoji>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.custom.emoji>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCustomEmojiEmojiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom.emoji(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCustomEmojiEmojiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.custom.emoji>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.custom.emoji>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.custom.emoji>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.custom.emoji>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCustomEmojiEmojiIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostSafetyReportMutationKey() {
  return ['safety', '/safety/report', 'POST'] as const
}

export function getPostSafetyReportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.safety.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.safety.report.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.safety.report.post>[0]
      options?: Parameters<typeof client.safety.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSafetyReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.safety.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSafetyReport<
  TError = Exclude<Awaited<ReturnType<typeof client.safety.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.safety.report.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.safety.report.post>[0]
          options?: Parameters<typeof client.safety.report.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSafetyReportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthAccountCreateMutationKey() {
  return ['auth', '/auth/account/create', 'POST'] as const
}

export function getPostAuthAccountCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.account.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.account.create.post>[0]
      options?: Parameters<typeof client.auth.account.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthAccountCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.account.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthAccountCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.account.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.account.create.post>[0]
          options?: Parameters<typeof client.auth.account.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthAccountCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthAccountReverifyMutationKey() {
  return ['auth', '/auth/account/reverify', 'POST'] as const
}

export function getPostAuthAccountReverifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.reverify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.account.reverify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.account.reverify.post>[0]
      options?: Parameters<typeof client.auth.account.reverify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthAccountReverifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.account.reverify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthAccountReverify<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.reverify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.account.reverify.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.account.reverify.post>[0]
          options?: Parameters<typeof client.auth.account.reverify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthAccountReverifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAuthAccountDeleteMutationKey() {
  return ['auth', '/auth/account/delete', 'PUT'] as const
}

export function getPutAuthAccountDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.delete.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.account.delete.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.account.delete.put>[0]
      options?: Parameters<typeof client.auth.account.delete.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthAccountDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.account.delete.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthAccountDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.delete.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.account.delete.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.account.delete.put>[0]
          options?: Parameters<typeof client.auth.account.delete.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuthAccountDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthAccountDeleteMutationKey() {
  return ['auth', '/auth/account/delete', 'POST'] as const
}

export function getPostAuthAccountDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.account.delete.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.account.delete.post>[0]
      options?: Parameters<typeof client.auth.account.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthAccountDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.account.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthAccountDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.account.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.account.delete.post>[0]
          options?: Parameters<typeof client.auth.account.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthAccountDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthAccountIndexQueryKey() {
  return ['auth', '/auth/account/'] as const
}

export function getAuthAccountIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthAccountIndexQueryKey>
  >({
    queryKey: getAuthAccountIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthAccountIndex<
  TData = Extract<Awaited<ReturnType<typeof client.auth.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthAccountIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthAccountIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthAccountIndex<
  TData = Extract<Awaited<ReturnType<typeof client.auth.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthAccountIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthAccountIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthAccountDisableMutationKey() {
  return ['auth', '/auth/account/disable', 'POST'] as const
}

export function getPostAuthAccountDisableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.disable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.account.disable.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.account.disable.post>[0]
      options?: Parameters<typeof client.auth.account.disable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthAccountDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.account.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthAccountDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.account.disable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.account.disable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.account.disable.post>[0]
          options?: Parameters<typeof client.auth.account.disable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthAccountDisableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAuthAccountChangePasswordMutationKey() {
  return ['auth', '/auth/account/change/password', 'PATCH'] as const
}

export function getPatchAuthAccountChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.account.change.password.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.account.change.password.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.auth.account.change.password.patch>[0]
      options?: Parameters<typeof client.auth.account.change.password.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthAccountChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.account.change.password.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuthAccountChangePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.account.change.password.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.account.change.password.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.account.change.password.patch>[0]
          options?: Parameters<typeof client.auth.account.change.password.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuthAccountChangePasswordMutationOptions<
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

export function getPatchAuthAccountChangeEmailMutationKey() {
  return ['auth', '/auth/account/change/email', 'PATCH'] as const
}

export function getPatchAuthAccountChangeEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.account.change.email.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.account.change.email.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.auth.account.change.email.patch>[0]
      options?: Parameters<typeof client.auth.account.change.email.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthAccountChangeEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.account.change.email.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuthAccountChangeEmail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.account.change.email.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.account.change.email.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.account.change.email.patch>[0]
          options?: Parameters<typeof client.auth.account.change.email.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuthAccountChangeEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthAccountVerifyCodeMutationKey() {
  return ['auth', '/auth/account/verify/{code}', 'POST'] as const
}

export function getPostAuthAccountVerifyCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.account.verify>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.account.verify>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.account.verify>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.account.verify>['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.account.verify>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthAccountVerifyCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.account.verify(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthAccountVerifyCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.account.verify>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.account.verify>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.account.verify>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.account.verify>['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.account.verify>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthAccountVerifyCodeMutationOptions<TError, TOnMutateResult>(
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

export function getPostAuthAccountResetPasswordMutationKey() {
  return ['auth', '/auth/account/reset_password', 'POST'] as const
}

export function getPostAuthAccountResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.account.reset_password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.account.reset_password.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.auth.account.reset_password.post>[0]
      options?: Parameters<typeof client.auth.account.reset_password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthAccountResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.account.reset_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthAccountResetPassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.account.reset_password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.account.reset_password.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.account.reset_password.post>[0]
          options?: Parameters<typeof client.auth.account.reset_password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthAccountResetPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAuthAccountResetPasswordMutationKey() {
  return ['auth', '/auth/account/reset_password', 'PATCH'] as const
}

export function getPatchAuthAccountResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.account.reset_password.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.account.reset_password.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.auth.account.reset_password.patch>[0]
      options?: Parameters<typeof client.auth.account.reset_password.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthAccountResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.account.reset_password.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuthAccountResetPassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.account.reset_password.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.account.reset_password.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.account.reset_password.patch>[0]
          options?: Parameters<typeof client.auth.account.reset_password.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuthAccountResetPasswordMutationOptions<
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

export function getPostAuthSessionLoginMutationKey() {
  return ['auth', '/auth/session/login', 'POST'] as const
}

export function getPostAuthSessionLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.session.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.session.login.post>[0]
      options?: Parameters<typeof client.auth.session.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthSessionLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthSessionLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.session.login.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.session.login.post>[0]
          options?: Parameters<typeof client.auth.session.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthSessionLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthSessionLogoutMutationKey() {
  return ['auth', '/auth/session/logout', 'POST'] as const
}

export function getPostAuthSessionLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.session.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.session.logout.post>[0]
      options?: Parameters<typeof client.auth.session.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthSessionLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthSessionLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.session.logout.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.session.logout.post>[0]
          options?: Parameters<typeof client.auth.session.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthSessionLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthSessionAllQueryKey() {
  return ['auth', '/auth/session/all'] as const
}

export function getAuthSessionAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.session.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.all.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.session.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.session.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthSessionAllQueryKey>
  >({
    queryKey: getAuthSessionAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.session.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthSessionAll<
  TData = Extract<Awaited<ReturnType<typeof client.auth.session.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.session.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthSessionAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.session.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthSessionAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthSessionAll<
  TData = Extract<Awaited<ReturnType<typeof client.auth.session.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.session.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthSessionAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.session.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthSessionAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAuthSessionAllMutationKey() {
  return ['auth', '/auth/session/all', 'DELETE'] as const
}

export function getDeleteAuthSessionAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.all.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.session.all.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.session.all.delete>[0]
      options?: Parameters<typeof client.auth.session.all.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthSessionAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session.all.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthSessionAll<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.all.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.session.all.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.session.all.delete>[0]
          options?: Parameters<typeof client.auth.session.all.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthSessionAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthSessionIdMutationKey() {
  return ['auth', '/auth/session/{id}', 'DELETE'] as const
}

export function getDeleteAuthSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.session>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.session>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.session>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.session>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.session>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.session>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.session>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.session>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.session>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.auth.session>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthSessionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAuthSessionIdMutationKey() {
  return ['auth', '/auth/session/{id}', 'PATCH'] as const
}

export function getPatchAuthSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.session>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.session>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.session>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.session>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.auth.session>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuthSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.session>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.session>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.session>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.session>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.auth.session>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuthSessionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAuthMfaTicketMutationKey() {
  return ['auth', '/auth/mfa/ticket', 'PUT'] as const
}

export function getPutAuthMfaTicketMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.ticket.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.ticket.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.mfa.ticket.put>[0]
      options?: Parameters<typeof client.auth.mfa.ticket.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthMfaTicketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.ticket.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthMfaTicket<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.ticket.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.ticket.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.mfa.ticket.put>[0]
          options?: Parameters<typeof client.auth.mfa.ticket.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuthMfaTicketMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthMfaIndexQueryKey() {
  return ['auth', '/auth/mfa/'] as const
}

export function getAuthMfaIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.mfa.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthMfaIndexQueryKey>
  >({
    queryKey: getAuthMfaIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.mfa.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthMfaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthMfaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.mfa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthMfaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthMfaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthMfaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.mfa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthMfaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthMfaRecoveryMutationKey() {
  return ['auth', '/auth/mfa/recovery', 'POST'] as const
}

export function getPostAuthMfaRecoveryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.recovery.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.recovery.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.mfa.recovery.post>[0]
      options?: Parameters<typeof client.auth.mfa.recovery.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMfaRecoveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.recovery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthMfaRecovery<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.recovery.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.recovery.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.mfa.recovery.post>[0]
          options?: Parameters<typeof client.auth.mfa.recovery.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthMfaRecoveryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAuthMfaRecoveryMutationKey() {
  return ['auth', '/auth/mfa/recovery', 'PATCH'] as const
}

export function getPatchAuthMfaRecoveryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.recovery.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.recovery.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.mfa.recovery.patch>[0]
      options?: Parameters<typeof client.auth.mfa.recovery.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthMfaRecoveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.recovery.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuthMfaRecovery<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.recovery.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.mfa.recovery.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.mfa.recovery.patch>[0]
          options?: Parameters<typeof client.auth.mfa.recovery.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuthMfaRecoveryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthMfaMethodsQueryKey() {
  return ['auth', '/auth/mfa/methods'] as const
}

export function getAuthMfaMethodsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.methods.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.mfa.methods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.methods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthMfaMethodsQueryKey>
  >({
    queryKey: getAuthMfaMethodsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.mfa.methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthMfaMethods<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.methods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthMfaMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.mfa.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthMfaMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthMfaMethods<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.methods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthMfaMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.mfa.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthMfaMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAuthMfaTotpMutationKey() {
  return ['auth', '/auth/mfa/totp', 'PUT'] as const
}

export function getPutAuthMfaTotpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.totp.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.totp.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.mfa.totp.put>[0]
      options?: Parameters<typeof client.auth.mfa.totp.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthMfaTotpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.totp.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthMfaTotp<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.totp.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.totp.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.mfa.totp.put>[0]
          options?: Parameters<typeof client.auth.mfa.totp.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuthMfaTotpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthMfaTotpMutationKey() {
  return ['auth', '/auth/mfa/totp', 'POST'] as const
}

export function getPostAuthMfaTotpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.totp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.totp.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.mfa.totp.post>[0]
      options?: Parameters<typeof client.auth.mfa.totp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMfaTotpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.totp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthMfaTotp<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.totp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.totp.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.mfa.totp.post>[0]
          options?: Parameters<typeof client.auth.mfa.totp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthMfaTotpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthMfaTotpMutationKey() {
  return ['auth', '/auth/mfa/totp', 'DELETE'] as const
}

export function getDeleteAuthMfaTotpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.totp.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.totp.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.mfa.totp.delete>[0]
      options?: Parameters<typeof client.auth.mfa.totp.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthMfaTotpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.totp.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthMfaTotp<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.totp.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.totp.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.mfa.totp.delete>[0]
          options?: Parameters<typeof client.auth.mfa.totp.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthMfaTotpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOnboardHelloQueryKey() {
  return ['onboard', '/onboard/hello'] as const
}

export function getOnboardHelloQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.onboard.hello.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.onboard.hello.get>>['error'], null>,
>(options?: Parameters<typeof client.onboard.hello.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.onboard.hello.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOnboardHelloQueryKey>
  >({
    queryKey: getOnboardHelloQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.onboard.hello.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOnboardHello<
  TData = Extract<Awaited<ReturnType<typeof client.onboard.hello.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.onboard.hello.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.onboard.hello.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOnboardHelloQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.onboard.hello.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOnboardHelloQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOnboardHello<
  TData = Extract<Awaited<ReturnType<typeof client.onboard.hello.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.onboard.hello.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.onboard.hello.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOnboardHelloQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.onboard.hello.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOnboardHelloQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOnboardCompleteMutationKey() {
  return ['onboard', '/onboard/complete', 'POST'] as const
}

export function getPostOnboardCompleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.onboard.complete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.onboard.complete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.onboard.complete.post>[0]
      options?: Parameters<typeof client.onboard.complete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOnboardCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.onboard.complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOnboardComplete<
  TError = Exclude<Awaited<ReturnType<typeof client.onboard.complete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.onboard.complete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.onboard.complete.post>[0]
          options?: Parameters<typeof client.onboard.complete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOnboardCompleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPolicyAcknowledgeMutationKey() {
  return ['policy', '/policy/acknowledge', 'POST'] as const
}

export function getPostPolicyAcknowledgeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.policy.acknowledge.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.policy.acknowledge.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.policy.acknowledge.post>[0]
      options?: Parameters<typeof client.policy.acknowledge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPolicyAcknowledgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policy.acknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPolicyAcknowledge<
  TError = Exclude<Awaited<ReturnType<typeof client.policy.acknowledge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.policy.acknowledge.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.policy.acknowledge.post>[0]
          options?: Parameters<typeof client.policy.acknowledge.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPolicyAcknowledgeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPushSubscribeMutationKey() {
  return ['push', '/push/subscribe', 'POST'] as const
}

export function getPostPushSubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.push.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.push.subscribe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.push.subscribe.post>[0]
      options?: Parameters<typeof client.push.subscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPushSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPushSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.push.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.push.subscribe.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.push.subscribe.post>[0]
          options?: Parameters<typeof client.push.subscribe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPushSubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPushUnsubscribeMutationKey() {
  return ['push', '/push/unsubscribe', 'POST'] as const
}

export function getPostPushUnsubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.push.unsubscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.push.unsubscribe.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.push.unsubscribe.post>[0]
      options?: Parameters<typeof client.push.unsubscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPushUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.push.unsubscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPushUnsubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.push.unsubscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.push.unsubscribe.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.push.unsubscribe.post>[0]
          options?: Parameters<typeof client.push.unsubscribe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPushUnsubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncSettingsFetchMutationKey() {
  return ['sync', '/sync/settings/fetch', 'POST'] as const
}

export function getPostSyncSettingsFetchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.settings.fetch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.settings.fetch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.settings.fetch.post>[0]
      options?: Parameters<typeof client.sync.settings.fetch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncSettingsFetchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.settings.fetch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncSettingsFetch<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.settings.fetch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.settings.fetch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sync.settings.fetch.post>[0]
          options?: Parameters<typeof client.sync.settings.fetch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncSettingsFetchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncSettingsSetMutationKey() {
  return ['sync', '/sync/settings/set', 'POST'] as const
}

export function getPostSyncSettingsSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.settings.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.settings.set.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.settings.set.post>[0]
      options?: Parameters<typeof client.sync.settings.set.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncSettingsSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.settings.set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncSettingsSet<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.settings.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.settings.set.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.settings.set.post>[0]
          options?: Parameters<typeof client.sync.settings.set.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncSettingsSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSyncUnreadsQueryKey() {
  return ['sync', '/sync/unreads'] as const
}

export function getSyncUnreadsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sync.unreads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.unreads.get>>['error'], null>,
>(options?: Parameters<typeof client.sync.unreads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sync.unreads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSyncUnreadsQueryKey>
  >({
    queryKey: getSyncUnreadsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync.unreads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSyncUnreads<
  TData = Extract<Awaited<ReturnType<typeof client.sync.unreads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.unreads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sync.unreads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSyncUnreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.unreads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSyncUnreadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSyncUnreads<
  TData = Extract<Awaited<ReturnType<typeof client.sync.unreads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.unreads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sync.unreads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSyncUnreadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.unreads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSyncUnreadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteWebhooksWebhookIdTokenMessageIdMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}/{token}/{message_id}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdTokenMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.webhooks>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdTokenMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params)(params2)(params3).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookIdTokenMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.webhooks>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['delete']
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
  const mutationDefaults = getDeleteWebhooksWebhookIdTokenMessageIdMutationOptions<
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

export function getPatchWebhooksWebhookIdTokenMessageIdMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}/{token}/{message_id}', 'PATCH'] as const
}

export function getPatchWebhooksWebhookIdTokenMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.webhooks>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhooksWebhookIdTokenMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params)(params2)(params3).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksWebhookIdTokenMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.webhooks>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.webhooks>>>['patch']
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
  const mutationDefaults = getPatchWebhooksWebhookIdTokenMessageIdMutationOptions<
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

export function getWebhooksWebhookIdTokenQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
) {
  return ['webhooks', '/webhooks/{webhook_id}/{token}', params, params2] as const
}

export function getWebhooksWebhookIdTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdTokenQueryKey>
  >({
    queryKey: getWebhooksWebhookIdTokenQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksWebhookIdToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWebhooksWebhookIdTokenQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookIdToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWebhooksWebhookIdTokenQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWebhooksWebhookIdTokenMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}/{token}', 'POST'] as const
}

export function getPostWebhooksWebhookIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksWebhookIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksWebhookIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksWebhookIdTokenMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteWebhooksWebhookIdTokenMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}/{token}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksWebhookIdTokenMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPatchWebhooksWebhookIdTokenMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}/{token}', 'PATCH'] as const
}

export function getPatchWebhooksWebhookIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhooksWebhookIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksWebhookIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWebhooksWebhookIdTokenMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getWebhooksWebhookIdQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhook_id}', params] as const
}

export function getWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdQueryKey>
  >({
    queryKey: getWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}', 'PATCH'] as const
}

export function getPatchWebhooksWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksWebhookIdTokenGithubMutationKey() {
  return ['webhooks', '/webhooks/{webhook_id}/{token}/github', 'POST'] as const
}

export function getPostWebhooksWebhookIdTokenGithubMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['github']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['github']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['github']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['github']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksWebhookIdTokenGithubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params)(params2).github.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksWebhookIdTokenGithub<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['github']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhooks>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhooks>>['github']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['github']['post']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.webhooks>>['github']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksWebhookIdTokenGithubMutationOptions<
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
