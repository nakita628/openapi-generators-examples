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

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSettingsTeams202609QueryKey(
  options?: Parameters<(typeof client.settings.teams)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/teams/2026-09', keyArgs] as const
}

export function getSettingsTeams202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings.teams)['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsTeams202609QueryKey>
  >({
    queryKey: getSettingsTeams202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.teams['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsTeams202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTeams202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings.teams)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsTeams202609QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsTeams202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTeams202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings.teams)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsTeams202609QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsTeams202609MutationKey() {
  return ['settings', '/settings/teams/2026-09', 'POST'] as const
}

export function getPostSettingsTeams202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings.teams)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.settings.teams)['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsTeams202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.teams['2026-09'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsTeams202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.settings.teams)['2026-09']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.settings.teams)['2026-09']['post']>[0]
          options?: Parameters<(typeof client.settings.teams)['2026-09']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsTeams202609MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsTeams202609TeamIdQueryKey(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
) {
  return ['settings', '/settings/teams/2026-09/{teamId}', params] as const
}

export function getSettingsTeams202609TeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsTeams202609TeamIdQueryKey>
  >({
    queryKey: getSettingsTeams202609TeamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.teams['2026-09'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsTeams202609TeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTeams202609TeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsTeams202609TeamIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsTeams202609TeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTeams202609TeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsTeams202609TeamIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSettingsTeams202609TeamIdMutationKey() {
  return ['settings', '/settings/teams/2026-09/{teamId}', 'DELETE'] as const
}

export function getDeleteSettingsTeams202609TeamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.settings.teams)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsTeams202609TeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.teams['2026-09'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsTeams202609TeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSettingsTeams202609TeamIdMutationOptions<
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

export function getPatchSettingsTeams202609TeamIdMutationKey() {
  return ['settings', '/settings/teams/2026-09/{teamId}', 'PATCH'] as const
}

export function getPatchSettingsTeams202609TeamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.settings.teams)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSettingsTeams202609TeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.teams['2026-09'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSettingsTeams202609TeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSettingsTeams202609TeamIdMutationOptions<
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

export function getSettingsTeams202609TeamIdMembersQueryKey(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/teams/2026-09/{teamId}/members', params, keyArgs] as const
}

export function getSettingsTeams202609TeamIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsTeams202609TeamIdMembersQueryKey>
  >({
    queryKey: getSettingsTeams202609TeamIdMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.teams['2026-09'](params).members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsTeams202609TeamIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTeams202609TeamIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsTeams202609TeamIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsTeams202609TeamIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTeams202609TeamIdMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsTeams202609TeamIdMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsTeams202609TeamIdMembersMutationKey() {
  return ['settings', '/settings/teams/2026-09/{teamId}/members', 'POST'] as const
}

export function getPostSettingsTeams202609TeamIdMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.settings.teams)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsTeams202609TeamIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.teams['2026-09'](params).members.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsTeams202609TeamIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.settings.teams)['2026-09']>['members']['post']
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
  const mutationDefaults = getPostSettingsTeams202609TeamIdMembersMutationOptions<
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

export function getPostSettingsTeams202609TeamIdMembersBatchMutationKey() {
  return ['settings', '/settings/teams/2026-09/{teamId}/members/batch', 'POST'] as const
}

export function getPostSettingsTeams202609TeamIdMembersBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.settings.teams)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsTeams202609TeamIdMembersBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.teams['2026-09'](params).members.batch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsTeams202609TeamIdMembersBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.settings.teams)['2026-09']>['members']['batch']['post']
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
  const mutationDefaults = getPostSettingsTeams202609TeamIdMembersBatchMutationOptions<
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

export function getDeleteSettingsTeams202609TeamIdMembersUserIdMutationKey() {
  return ['settings', '/settings/teams/2026-09/{teamId}/members/{userId}', 'DELETE'] as const
}

export function getDeleteSettingsTeams202609TeamIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsTeams202609TeamIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.teams['2026-09'](params)
        .members(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsTeams202609TeamIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.settings.teams)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.settings.teams)['2026-09']>['members']>['delete']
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
  const mutationDefaults = getDeleteSettingsTeams202609TeamIdMembersUserIdMutationOptions<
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
