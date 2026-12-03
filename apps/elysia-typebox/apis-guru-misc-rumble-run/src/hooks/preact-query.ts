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

export function getAccountKey() {
  return ['account'] as const
}

export function getExportKey() {
  return ['export'] as const
}

export function getOrgKey() {
  return ['org'] as const
}

export function getReleasesKey() {
  return ['releases'] as const
}

export function getAccountAgentsQueryKey(
  options?: Parameters<typeof client.account.agents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/agents', keyArgs] as const
}

export function getAccountAgentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.agents.get>>['error'], null>,
>(options?: Parameters<typeof client.account.agents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.agents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountAgentsQueryKey>
  >({
    queryKey: getAccountAgentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.agents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountAgents<
  TData = Extract<Awaited<ReturnType<typeof client.account.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountAgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountAgents<
  TData = Extract<Awaited<ReturnType<typeof client.account.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountAgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountCredentialsQueryKey(
  options?: Parameters<typeof client.account.credentials.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/credentials', keyArgs] as const
}

export function getAccountCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.credentials.get>>['error'], null>,
>(options?: Parameters<typeof client.account.credentials.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.credentials.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCredentialsQueryKey>
  >({
    queryKey: getAccountCredentialsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.credentials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.credentials.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountCredentialsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.credentials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.credentials.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountCredentialsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountCredentialsMutationKey() {
  return ['account', '/account/credentials', 'PUT'] as const
}

export function getPutAccountCredentialsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.credentials.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.credentials.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.credentials.put>[0]
      options?: Parameters<typeof client.account.credentials.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.credentials.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.account.credentials.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.credentials.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.credentials.put>[0]
          options?: Parameters<typeof client.account.credentials.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountCredentialsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountCredentialsCredentialIdQueryKey(
  params: Parameters<typeof client.account.credentials>[0],
) {
  return ['account', '/account/credentials/{credential_id}', params] as const
}

export function getAccountCredentialsCredentialIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.credentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.credentials>[0],
  options?: Parameters<ReturnType<typeof client.account.credentials>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.credentials>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCredentialsCredentialIdQueryKey>
  >({
    queryKey: getAccountCredentialsCredentialIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .credentials(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountCredentialsCredentialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.credentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.credentials>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.credentials>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCredentialsCredentialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.credentials>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountCredentialsCredentialIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountCredentialsCredentialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.credentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.credentials>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.credentials>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCredentialsCredentialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.credentials>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountCredentialsCredentialIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountCredentialsCredentialIdMutationKey() {
  return ['account', '/account/credentials/{credential_id}', 'DELETE'] as const
}

export function getDeleteAccountCredentialsCredentialIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.credentials>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.credentials>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.credentials>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.credentials>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountCredentialsCredentialIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.credentials(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountCredentialsCredentialId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.credentials>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.credentials>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.credentials>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.credentials>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountCredentialsCredentialIdMutationOptions<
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

export function getAccountEventsJsonQueryKey(
  options?: Parameters<(typeof client.account)['events.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/events.json', keyArgs] as const
}

export function getAccountEventsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account)['events.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['events.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.account)['events.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account)['events.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountEventsJsonQueryKey>
  >({
    queryKey: getAccountEventsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account['events.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountEventsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account)['events.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['events.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account)['events.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountEventsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.account)['events.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountEventsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountEventsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account)['events.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['events.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account)['events.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountEventsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.account)['events.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountEventsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountEventsJsonlQueryKey(
  options?: Parameters<(typeof client.account)['events.jsonl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/events.jsonl', keyArgs] as const
}

export function getAccountEventsJsonlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account)['events.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['events.jsonl']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.account)['events.jsonl']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account)['events.jsonl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountEventsJsonlQueryKey>
  >({
    queryKey: getAccountEventsJsonlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account['events.jsonl'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountEventsJsonl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account)['events.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['events.jsonl']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account)['events.jsonl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountEventsJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.account)['events.jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountEventsJsonlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountEventsJsonl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account)['events.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['events.jsonl']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account)['events.jsonl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountEventsJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.account)['events.jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountEventsJsonlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountGroupsQueryKey() {
  return ['account', '/account/groups'] as const
}

export function getAccountGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.account.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGroupsQueryKey>
  >({
    queryKey: getAccountGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountGroups<
  TData = Extract<Awaited<ReturnType<typeof client.account.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountGroups<
  TData = Extract<Awaited<ReturnType<typeof client.account.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountGroupsMutationKey() {
  return ['account', '/account/groups', 'PUT'] as const
}

export function getPutAccountGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.groups.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.groups.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.groups.put>[0]
      options?: Parameters<typeof client.account.groups.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.groups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.account.groups.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.groups.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.groups.put>[0]
          options?: Parameters<typeof client.account.groups.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountGroupsMutationKey() {
  return ['account', '/account/groups', 'POST'] as const
}

export function getPostAccountGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.groups.post>[0]
      options?: Parameters<typeof client.account.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.account.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.groups.post>[0]
          options?: Parameters<typeof client.account.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountGroupsGroupIdQueryKey(
  params: Parameters<typeof client.account.groups>[0],
) {
  return ['account', '/account/groups/{group_id}', params] as const
}

export function getAccountGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.groups>[0],
  options?: Parameters<ReturnType<typeof client.account.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGroupsGroupIdQueryKey>
  >({
    queryKey: getAccountGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountGroupsGroupIdMutationKey() {
  return ['account', '/account/groups/{group_id}', 'DELETE'] as const
}

export function getDeleteAccountGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountKeysQueryKey() {
  return ['account', '/account/keys'] as const
}

export function getAccountKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.keys.get>>['error'], null>,
>(options?: Parameters<typeof client.account.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountKeysQueryKey>
  >({
    queryKey: getAccountKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountKeys<
  TData = Extract<Awaited<ReturnType<typeof client.account.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountKeys<
  TData = Extract<Awaited<ReturnType<typeof client.account.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountKeysMutationKey() {
  return ['account', '/account/keys', 'PUT'] as const
}

export function getPutAccountKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.keys.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.keys.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.keys.put>[0]
      options?: Parameters<typeof client.account.keys.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.keys.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.account.keys.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.keys.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.keys.put>[0]
          options?: Parameters<typeof client.account.keys.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountKeysKeyIdQueryKey(params: Parameters<typeof client.account.keys>[0]) {
  return ['account', '/account/keys/{key_id}', params] as const
}

export function getAccountKeysKeyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.keys>[0],
  options?: Parameters<ReturnType<typeof client.account.keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountKeysKeyIdQueryKey>
  >({
    queryKey: getAccountKeysKeyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountKeysKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountKeysKeyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountKeysKeyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAccountKeysKeyIdMutationKey() {
  return ['account', '/account/keys/{key_id}', 'DELETE'] as const
}

export function getDeleteAccountKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.keys>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.keys>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.keys>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountKeysKeyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAccountKeysKeyIdRotateMutationKey() {
  return ['account', '/account/keys/{key_id}/rotate', 'PATCH'] as const
}

export function getPatchAccountKeysKeyIdRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.keys>['rotate']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.keys>['rotate']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.keys>['rotate']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.account.keys>['rotate']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountKeysKeyIdRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.keys(params).rotate.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountKeysKeyIdRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.keys>['rotate']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.keys>['rotate']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.keys>['rotate']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.account.keys>['rotate']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountKeysKeyIdRotateMutationOptions<TError, TOnMutateResult>(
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

export function getAccountLicenseQueryKey() {
  return ['account', '/account/license'] as const
}

export function getAccountLicenseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.license.get>>['error'], null>,
>(options?: Parameters<typeof client.account.license.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.license.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountLicenseQueryKey>
  >({
    queryKey: getAccountLicenseQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.license.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountLicense<
  TData = Extract<Awaited<ReturnType<typeof client.account.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.license.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.license.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountLicenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.license.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountLicenseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountLicense<
  TData = Extract<Awaited<ReturnType<typeof client.account.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.license.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.license.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountLicenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.license.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountLicenseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountOrgsQueryKey(options?: Parameters<typeof client.account.orgs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/orgs', keyArgs] as const
}

export function getAccountOrgsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.orgs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.orgs.get>>['error'], null>,
>(options?: Parameters<typeof client.account.orgs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.orgs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountOrgsQueryKey>
  >({
    queryKey: getAccountOrgsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.orgs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountOrgs<
  TData = Extract<Awaited<ReturnType<typeof client.account.orgs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.orgs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.orgs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountOrgsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.orgs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountOrgsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountOrgs<
  TData = Extract<Awaited<ReturnType<typeof client.account.orgs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.orgs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.orgs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountOrgsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.orgs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountOrgsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountOrgsMutationKey() {
  return ['account', '/account/orgs', 'PUT'] as const
}

export function getPutAccountOrgsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.orgs.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.orgs.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.orgs.put>[0]
      options?: Parameters<typeof client.account.orgs.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountOrgsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.orgs.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountOrgs<
  TError = Exclude<Awaited<ReturnType<typeof client.account.orgs.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.orgs.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.orgs.put>[0]
          options?: Parameters<typeof client.account.orgs.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountOrgsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountOrgsOrgIdQueryKey(params: Parameters<typeof client.account.orgs>[0]) {
  return ['account', '/account/orgs/{org_id}', params] as const
}

export function getAccountOrgsOrgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.orgs>[0],
  options?: Parameters<ReturnType<typeof client.account.orgs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.orgs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountOrgsOrgIdQueryKey>
  >({
    queryKey: getAccountOrgsOrgIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .orgs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountOrgsOrgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.orgs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.orgs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountOrgsOrgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.orgs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountOrgsOrgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountOrgsOrgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.orgs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.orgs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountOrgsOrgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.orgs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountOrgsOrgIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAccountOrgsOrgIdMutationKey() {
  return ['account', '/account/orgs/{org_id}', 'DELETE'] as const
}

export function getDeleteAccountOrgsOrgIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.orgs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.orgs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.orgs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.orgs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountOrgsOrgIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.orgs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountOrgsOrgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.orgs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.orgs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.orgs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.orgs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountOrgsOrgIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAccountOrgsOrgIdMutationKey() {
  return ['account', '/account/orgs/{org_id}', 'PATCH'] as const
}

export function getPatchAccountOrgsOrgIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.orgs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.orgs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.orgs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.account.orgs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountOrgsOrgIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.orgs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountOrgsOrgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.orgs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.orgs>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.orgs>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.account.orgs>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountOrgsOrgIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountOrgsOrgIdExportTokenMutationKey() {
  return ['account', '/account/orgs/{org_id}/exportToken', 'DELETE'] as const
}

export function getDeleteAccountOrgsOrgIdExportTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['exportToken']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.orgs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.orgs>['exportToken']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.orgs>['exportToken']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.orgs>['exportToken']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountOrgsOrgIdExportTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.orgs(params).exportToken.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountOrgsOrgIdExportToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.orgs>['exportToken']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.orgs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.orgs>['exportToken']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.orgs>['exportToken']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.orgs>['exportToken']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountOrgsOrgIdExportTokenMutationOptions<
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

export function getPatchAccountOrgsOrgIdExportTokenRotateMutationKey() {
  return ['account', '/account/orgs/{org_id}/exportToken/rotate', 'PATCH'] as const
}

export function getPatchAccountOrgsOrgIdExportTokenRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.orgs>['exportToken']['rotate']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.orgs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.orgs>['exportToken']['rotate']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.orgs>['exportToken']['rotate']['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.account.orgs>['exportToken']['rotate']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountOrgsOrgIdExportTokenRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .orgs(params)
        .exportToken.rotate.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountOrgsOrgIdExportTokenRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.orgs>['exportToken']['rotate']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.orgs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.orgs>['exportToken']['rotate']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.account.orgs>['exportToken']['rotate']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.account.orgs>['exportToken']['rotate']['patch']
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
  const mutationDefaults = getPatchAccountOrgsOrgIdExportTokenRotateMutationOptions<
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

export function getAccountSitesQueryKey(options?: Parameters<typeof client.account.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/sites', keyArgs] as const
}

export function getAccountSitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.account.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSitesQueryKey>
  >({
    queryKey: getAccountSitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountSites<
  TData = Extract<Awaited<ReturnType<typeof client.account.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountSites<
  TData = Extract<Awaited<ReturnType<typeof client.account.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountSsoGroupsQueryKey() {
  return ['account', '/account/sso/groups'] as const
}

export function getAccountSsoGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.sso.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.sso.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.account.sso.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.sso.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSsoGroupsQueryKey>
  >({
    queryKey: getAccountSsoGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.sso.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountSsoGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.sso.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.sso.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.sso.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSsoGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.sso.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountSsoGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountSsoGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.sso.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.sso.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.sso.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSsoGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.sso.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountSsoGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountSsoGroupsMutationKey() {
  return ['account', '/account/sso/groups', 'PUT'] as const
}

export function getPutAccountSsoGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sso.groups.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.sso.groups.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.sso.groups.put>[0]
      options?: Parameters<typeof client.account.sso.groups.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountSsoGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sso.groups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountSsoGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sso.groups.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.sso.groups.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.sso.groups.put>[0]
          options?: Parameters<typeof client.account.sso.groups.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountSsoGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountSsoGroupsMutationKey() {
  return ['account', '/account/sso/groups', 'POST'] as const
}

export function getPostAccountSsoGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sso.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.sso.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.sso.groups.post>[0]
      options?: Parameters<typeof client.account.sso.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountSsoGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sso.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountSsoGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sso.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.sso.groups.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.sso.groups.post>[0]
          options?: Parameters<typeof client.account.sso.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountSsoGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountSsoGroupsGroupMappingIdQueryKey(
  params: Parameters<typeof client.account.sso.groups>[0],
) {
  return ['account', '/account/sso/groups/{group_mapping_id}', params] as const
}

export function getAccountSsoGroupsGroupMappingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.sso.groups>[0],
  options?: Parameters<ReturnType<typeof client.account.sso.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSsoGroupsGroupMappingIdQueryKey>
  >({
    queryKey: getAccountSsoGroupsGroupMappingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.sso
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountSsoGroupsGroupMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.sso.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSsoGroupsGroupMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.sso.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountSsoGroupsGroupMappingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountSsoGroupsGroupMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.sso.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSsoGroupsGroupMappingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.sso.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountSsoGroupsGroupMappingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountSsoGroupsGroupMappingIdMutationKey() {
  return ['account', '/account/sso/groups/{group_mapping_id}', 'DELETE'] as const
}

export function getDeleteAccountSsoGroupsGroupMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.sso.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.sso.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.sso.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountSsoGroupsGroupMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sso.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountSsoGroupsGroupMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.sso.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.sso.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.sso.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.sso.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountSsoGroupsGroupMappingIdMutationOptions<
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

export function getAccountTasksQueryKey(options?: Parameters<typeof client.account.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/tasks', keyArgs] as const
}

export function getAccountTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.account.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountTasksQueryKey>
  >({
    queryKey: getAccountTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountTasks<
  TData = Extract<Awaited<ReturnType<typeof client.account.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountTasks<
  TData = Extract<Awaited<ReturnType<typeof client.account.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountTasksTemplatesQueryKey(
  options?: Parameters<typeof client.account.tasks.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/tasks/templates', keyArgs] as const
}

export function getAccountTasksTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.tasks.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.tasks.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.account.tasks.templates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.tasks.templates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountTasksTemplatesQueryKey>
  >({
    queryKey: getAccountTasksTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.tasks.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountTasksTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.tasks.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.tasks.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.tasks.templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTasksTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.tasks.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountTasksTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountTasksTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.tasks.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.tasks.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.tasks.templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTasksTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.tasks.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountTasksTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountTasksTemplatesMutationKey() {
  return ['account', '/account/tasks/templates', 'PUT'] as const
}

export function getPutAccountTasksTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.tasks.templates.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.tasks.templates.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.tasks.templates.put>[0]
      options?: Parameters<typeof client.account.tasks.templates.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountTasksTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.tasks.templates.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountTasksTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.account.tasks.templates.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.tasks.templates.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.tasks.templates.put>[0]
          options?: Parameters<typeof client.account.tasks.templates.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountTasksTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountTasksTemplatesMutationKey() {
  return ['account', '/account/tasks/templates', 'POST'] as const
}

export function getPostAccountTasksTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.tasks.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.tasks.templates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.tasks.templates.post>[0]
      options?: Parameters<typeof client.account.tasks.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountTasksTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.tasks.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountTasksTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.account.tasks.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.tasks.templates.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.tasks.templates.post>[0]
          options?: Parameters<typeof client.account.tasks.templates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountTasksTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountTasksTemplatesScanTemplateIdQueryKey(
  params: Parameters<typeof client.account.tasks.templates>[0],
) {
  return ['account', '/account/tasks/templates/{scan_template_id}', params] as const
}

export function getAccountTasksTemplatesScanTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.tasks.templates>[0],
  options?: Parameters<ReturnType<typeof client.account.tasks.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountTasksTemplatesScanTemplateIdQueryKey>
  >({
    queryKey: getAccountTasksTemplatesScanTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.tasks
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountTasksTemplatesScanTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.tasks.templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTasksTemplatesScanTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.tasks.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountTasksTemplatesScanTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountTasksTemplatesScanTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.tasks.templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTasksTemplatesScanTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.tasks.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountTasksTemplatesScanTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountTasksTemplatesScanTemplateIdMutationKey() {
  return ['account', '/account/tasks/templates/{scan_template_id}', 'DELETE'] as const
}

export function getDeleteAccountTasksTemplatesScanTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.tasks.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.tasks.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.tasks.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountTasksTemplatesScanTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.tasks.templates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountTasksTemplatesScanTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.tasks.templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.tasks.templates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.tasks.templates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.tasks.templates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountTasksTemplatesScanTemplateIdMutationOptions<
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

export function getAccountUsersQueryKey() {
  return ['account', '/account/users'] as const
}

export function getAccountUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.users.get>>['error'], null>,
>(options?: Parameters<typeof client.account.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountUsersQueryKey>
  >({
    queryKey: getAccountUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountUsers<
  TData = Extract<Awaited<ReturnType<typeof client.account.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountUsers<
  TData = Extract<Awaited<ReturnType<typeof client.account.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountUsersMutationKey() {
  return ['account', '/account/users', 'PUT'] as const
}

export function getPutAccountUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.users.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.users.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.users.put>[0]
      options?: Parameters<typeof client.account.users.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.account.users.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.users.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.users.put>[0]
          options?: Parameters<typeof client.account.users.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountUsersInviteMutationKey() {
  return ['account', '/account/users/invite', 'PUT'] as const
}

export function getPutAccountUsersInviteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.users.invite.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.users.invite.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.users.invite.put>[0]
      options?: Parameters<typeof client.account.users.invite.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountUsersInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.users.invite.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountUsersInvite<
  TError = Exclude<Awaited<ReturnType<typeof client.account.users.invite.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.users.invite.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.users.invite.put>[0]
          options?: Parameters<typeof client.account.users.invite.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountUsersInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountUsersUserIdQueryKey(params: Parameters<typeof client.account.users>[0]) {
  return ['account', '/account/users/{user_id}', params] as const
}

export function getAccountUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.users>[0],
  options?: Parameters<ReturnType<typeof client.account.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountUsersUserIdQueryKey>
  >({
    queryKey: getAccountUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAccountUsersUserIdMutationKey() {
  return ['account', '/account/users/{user_id}', 'DELETE'] as const
}

export function getDeleteAccountUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountUsersUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountUsersUserIdMutationKey() {
  return ['account', '/account/users/{user_id}', 'PATCH'] as const
}

export function getPatchAccountUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.account.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.account.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountUsersUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountUsersUserIdResetLockoutMutationKey() {
  return ['account', '/account/users/{user_id}/resetLockout', 'PATCH'] as const
}

export function getPatchAccountUsersUserIdResetLockoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['resetLockout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.users>['resetLockout']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.users>['resetLockout']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.account.users>['resetLockout']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountUsersUserIdResetLockoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.users(params).resetLockout.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountUsersUserIdResetLockout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['resetLockout']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.users>['resetLockout']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.users>['resetLockout']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.account.users>['resetLockout']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountUsersUserIdResetLockoutMutationOptions<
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

export function getPatchAccountUsersUserIdResetMFAMutationKey() {
  return ['account', '/account/users/{user_id}/resetMFA', 'PATCH'] as const
}

export function getPatchAccountUsersUserIdResetMFAMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['resetMFA']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.users>['resetMFA']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.users>['resetMFA']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.account.users>['resetMFA']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountUsersUserIdResetMFAMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.users(params).resetMFA.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountUsersUserIdResetMFA<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['resetMFA']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.users>['resetMFA']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.users>['resetMFA']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.account.users>['resetMFA']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountUsersUserIdResetMFAMutationOptions<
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

export function getPatchAccountUsersUserIdResetPasswordMutationKey() {
  return ['account', '/account/users/{user_id}/resetPassword', 'PATCH'] as const
}

export function getPatchAccountUsersUserIdResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['resetPassword']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.users>['resetPassword']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.users>['resetPassword']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.account.users>['resetPassword']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountUsersUserIdResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.users(params).resetPassword.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountUsersUserIdResetPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.users>['resetPassword']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.users>['resetPassword']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.users>['resetPassword']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.account.users>['resetPassword']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountUsersUserIdResetPasswordMutationOptions<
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

export function getExportOrgAssetsCiscoCsvQueryKey(
  options?: Parameters<(typeof client.export.org)['assets.cisco.csv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/assets.cisco.csv', keyArgs] as const
}

export function getExportOrgAssetsCiscoCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.cisco.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.cisco.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['assets.cisco.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['assets.cisco.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgAssetsCiscoCsvQueryKey>
  >({
    queryKey: getExportOrgAssetsCiscoCsvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['assets.cisco.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgAssetsCiscoCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.cisco.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.cisco.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.cisco.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsCiscoCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.cisco.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgAssetsCiscoCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgAssetsCiscoCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.cisco.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.cisco.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.cisco.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsCiscoCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.cisco.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgAssetsCiscoCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgAssetsCsvQueryKey(
  options?: Parameters<(typeof client.export.org)['assets.csv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/assets.csv', keyArgs] as const
}

export function getExportOrgAssetsCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['assets.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['assets.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgAssetsCsvQueryKey>
  >({
    queryKey: getExportOrgAssetsCsvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['assets.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgAssetsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgAssetsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgAssetsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgAssetsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgAssetsJsonQueryKey(
  options?: Parameters<(typeof client.export.org)['assets.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/assets.json', keyArgs] as const
}

export function getExportOrgAssetsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['assets.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['assets.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgAssetsJsonQueryKey>
  >({
    queryKey: getExportOrgAssetsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['assets.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgAssetsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgAssetsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgAssetsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgAssetsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgAssetsJsonlQueryKey(
  options?: Parameters<(typeof client.export.org)['assets.jsonl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/assets.jsonl', keyArgs] as const
}

export function getExportOrgAssetsJsonlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.jsonl']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['assets.jsonl']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['assets.jsonl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgAssetsJsonlQueryKey>
  >({
    queryKey: getExportOrgAssetsJsonlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['assets.jsonl'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgAssetsJsonl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.jsonl']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.jsonl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgAssetsJsonlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgAssetsJsonl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.jsonl']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.jsonl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgAssetsJsonlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgAssetsNmapXmlQueryKey(
  options?: Parameters<(typeof client.export.org)['assets.nmap.xml']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/assets.nmap.xml', keyArgs] as const
}

export function getExportOrgAssetsNmapXmlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.nmap.xml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.nmap.xml']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['assets.nmap.xml']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['assets.nmap.xml']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgAssetsNmapXmlQueryKey>
  >({
    queryKey: getExportOrgAssetsNmapXmlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['assets.nmap.xml'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgAssetsNmapXml<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.nmap.xml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.nmap.xml']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.nmap.xml']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsNmapXmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.nmap.xml']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgAssetsNmapXmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgAssetsNmapXml<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.nmap.xml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.nmap.xml']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.nmap.xml']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsNmapXmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.nmap.xml']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgAssetsNmapXmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgAssetsServicenowCsvQueryKey() {
  return ['export', '/export/org/assets.servicenow.csv'] as const
}

export function getExportOrgAssetsServicenowCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['assets.servicenow.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgAssetsServicenowCsvQueryKey>
  >({
    queryKey: getExportOrgAssetsServicenowCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['assets.servicenow.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgAssetsServicenowCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsServicenowCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.servicenow.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportOrgAssetsServicenowCsvQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportOrgAssetsServicenowCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsServicenowCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.servicenow.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportOrgAssetsServicenowCsvQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportOrgAssetsServicenowJsonQueryKey() {
  return ['export', '/export/org/assets.servicenow.json'] as const
}

export function getExportOrgAssetsServicenowJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['assets.servicenow.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgAssetsServicenowJsonQueryKey>
  >({
    queryKey: getExportOrgAssetsServicenowJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['assets.servicenow.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgAssetsServicenowJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsServicenowJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.servicenow.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportOrgAssetsServicenowJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportOrgAssetsServicenowJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['assets.servicenow.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsServicenowJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['assets.servicenow.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportOrgAssetsServicenowJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportOrgAssetsSyncCreatedAssetsJsonQueryKey(
  options?: Parameters<(typeof client.export.org.assets.sync.created)['assets.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/assets/sync/created/assets.json', keyArgs] as const
}

export function getExportOrgAssetsSyncCreatedAssetsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org.assets.sync.created)['assets.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.export.org.assets.sync.created)['assets.json']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org.assets.sync.created)['assets.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org.assets.sync.created)['assets.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgAssetsSyncCreatedAssetsJsonQueryKey>
  >({
    queryKey: getExportOrgAssetsSyncCreatedAssetsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org.assets.sync.created['assets.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgAssetsSyncCreatedAssetsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org.assets.sync.created)['assets.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.export.org.assets.sync.created)['assets.json']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org.assets.sync.created)['assets.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsSyncCreatedAssetsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org.assets.sync.created)['assets.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportOrgAssetsSyncCreatedAssetsJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportOrgAssetsSyncCreatedAssetsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org.assets.sync.created)['assets.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.export.org.assets.sync.created)['assets.json']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org.assets.sync.created)['assets.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsSyncCreatedAssetsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org.assets.sync.created)['assets.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportOrgAssetsSyncCreatedAssetsJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportOrgAssetsSyncUpdatedAssetsJsonQueryKey(
  options?: Parameters<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/assets/sync/updated/assets.json', keyArgs] as const
}

export function getExportOrgAssetsSyncUpdatedAssetsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgAssetsSyncUpdatedAssetsJsonQueryKey>
  >({
    queryKey: getExportOrgAssetsSyncUpdatedAssetsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org.assets.sync.updated['assets.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgAssetsSyncUpdatedAssetsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsSyncUpdatedAssetsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportOrgAssetsSyncUpdatedAssetsJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportOrgAssetsSyncUpdatedAssetsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgAssetsSyncUpdatedAssetsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org.assets.sync.updated)['assets.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportOrgAssetsSyncUpdatedAssetsJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportOrgServicesCsvQueryKey(
  options?: Parameters<(typeof client.export.org)['services.csv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/services.csv', keyArgs] as const
}

export function getExportOrgServicesCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['services.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['services.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgServicesCsvQueryKey>
  >({
    queryKey: getExportOrgServicesCsvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['services.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgServicesCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['services.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgServicesCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['services.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgServicesCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgServicesCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['services.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgServicesCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['services.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgServicesCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgServicesJsonQueryKey(
  options?: Parameters<(typeof client.export.org)['services.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/services.json', keyArgs] as const
}

export function getExportOrgServicesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['services.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['services.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgServicesJsonQueryKey>
  >({
    queryKey: getExportOrgServicesJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['services.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgServicesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['services.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgServicesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['services.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgServicesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgServicesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['services.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgServicesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['services.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgServicesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgServicesJsonlQueryKey(
  options?: Parameters<(typeof client.export.org)['services.jsonl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/services.jsonl', keyArgs] as const
}

export function getExportOrgServicesJsonlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.jsonl']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['services.jsonl']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['services.jsonl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgServicesJsonlQueryKey>
  >({
    queryKey: getExportOrgServicesJsonlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['services.jsonl'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgServicesJsonl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.jsonl']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['services.jsonl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgServicesJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['services.jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgServicesJsonlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgServicesJsonl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.jsonl']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['services.jsonl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgServicesJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['services.jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgServicesJsonlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgServicesServicenowCsvQueryKey() {
  return ['export', '/export/org/services.servicenow.csv'] as const
}

export function getExportOrgServicesServicenowCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.servicenow.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.servicenow.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['services.servicenow.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['services.servicenow.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgServicesServicenowCsvQueryKey>
  >({
    queryKey: getExportOrgServicesServicenowCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['services.servicenow.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgServicesServicenowCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.servicenow.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.servicenow.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['services.servicenow.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgServicesServicenowCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['services.servicenow.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getExportOrgServicesServicenowCsvQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseExportOrgServicesServicenowCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['services.servicenow.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['services.servicenow.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['services.servicenow.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgServicesServicenowCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['services.servicenow.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getExportOrgServicesServicenowCsvQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getExportOrgSitesCsvQueryKey() {
  return ['export', '/export/org/sites.csv'] as const
}

export function getExportOrgSitesCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['sites.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['sites.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['sites.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['sites.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgSitesCsvQueryKey>
  >({
    queryKey: getExportOrgSitesCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['sites.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgSitesCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['sites.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['sites.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['sites.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgSitesCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['sites.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgSitesCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgSitesCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['sites.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['sites.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['sites.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgSitesCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['sites.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgSitesCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgSitesJsonQueryKey(
  options?: Parameters<(typeof client.export.org)['sites.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/sites.json', keyArgs] as const
}

export function getExportOrgSitesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['sites.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['sites.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['sites.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['sites.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgSitesJsonQueryKey>
  >({
    queryKey: getExportOrgSitesJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['sites.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgSitesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['sites.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['sites.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['sites.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgSitesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['sites.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgSitesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgSitesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['sites.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['sites.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['sites.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgSitesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['sites.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgSitesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgSitesJsonlQueryKey(
  options?: Parameters<(typeof client.export.org)['sites.jsonl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/sites.jsonl', keyArgs] as const
}

export function getExportOrgSitesJsonlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['sites.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['sites.jsonl']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['sites.jsonl']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['sites.jsonl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgSitesJsonlQueryKey>
  >({
    queryKey: getExportOrgSitesJsonlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['sites.jsonl'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgSitesJsonl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['sites.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['sites.jsonl']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['sites.jsonl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgSitesJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['sites.jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgSitesJsonlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgSitesJsonl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['sites.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['sites.jsonl']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['sites.jsonl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgSitesJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['sites.jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgSitesJsonlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgWirelessCsvQueryKey(
  options?: Parameters<(typeof client.export.org)['wireless.csv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/wireless.csv', keyArgs] as const
}

export function getExportOrgWirelessCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['wireless.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['wireless.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['wireless.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['wireless.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgWirelessCsvQueryKey>
  >({
    queryKey: getExportOrgWirelessCsvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['wireless.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgWirelessCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['wireless.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['wireless.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['wireless.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgWirelessCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['wireless.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgWirelessCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgWirelessCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['wireless.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['wireless.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['wireless.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgWirelessCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['wireless.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgWirelessCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgWirelessJsonQueryKey(
  options?: Parameters<(typeof client.export.org)['wireless.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/wireless.json', keyArgs] as const
}

export function getExportOrgWirelessJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['wireless.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['wireless.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['wireless.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['wireless.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgWirelessJsonQueryKey>
  >({
    queryKey: getExportOrgWirelessJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['wireless.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgWirelessJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['wireless.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['wireless.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['wireless.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgWirelessJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['wireless.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgWirelessJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgWirelessJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['wireless.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['wireless.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['wireless.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgWirelessJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['wireless.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgWirelessJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getExportOrgWirelessJsonlQueryKey(
  options?: Parameters<(typeof client.export.org)['wireless.jsonl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['export', '/export/org/wireless.jsonl', keyArgs] as const
}

export function getExportOrgWirelessJsonlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['wireless.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['wireless.jsonl']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.export.org)['wireless.jsonl']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.export.org)['wireless.jsonl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExportOrgWirelessJsonlQueryKey>
  >({
    queryKey: getExportOrgWirelessJsonlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.export.org['wireless.jsonl'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExportOrgWirelessJsonl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['wireless.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['wireless.jsonl']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['wireless.jsonl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgWirelessJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['wireless.jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExportOrgWirelessJsonlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExportOrgWirelessJsonl<
  TData = Extract<
    Awaited<ReturnType<(typeof client.export.org)['wireless.jsonl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.export.org)['wireless.jsonl']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.export.org)['wireless.jsonl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExportOrgWirelessJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.export.org)['wireless.jsonl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExportOrgWirelessJsonlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgQueryKey() {
  return ['org', '/org'] as const
}

export function getOrgQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.get>>['error'], null>,
>(options?: Parameters<typeof client.org.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgQueryKey>
  >({
    queryKey: getOrgQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrg<
  TData = Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrg<
  TData = Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchOrgMutationKey() {
  return ['org', '/org', 'PATCH'] as const
}

export function getPatchOrgMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.org.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.org.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.org.patch>[0]
      options?: Parameters<typeof client.org.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrg<
  TError = Exclude<Awaited<ReturnType<typeof client.org.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.org.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.org.patch>[0]
          options?: Parameters<typeof client.org.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrgMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgAgentsQueryKey() {
  return ['org', '/org/agents'] as const
}

export function getOrgAgentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.org.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.agents.get>>['error'], null>,
>(options?: Parameters<typeof client.org.agents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.org.agents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgAgentsQueryKey>
  >({
    queryKey: getOrgAgentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.agents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgAgents<
  TData = Extract<Awaited<ReturnType<typeof client.org.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgAgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgAgents<
  TData = Extract<Awaited<ReturnType<typeof client.org.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgAgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgAgentsAgentIdQueryKey(params: Parameters<typeof client.org.agents>[0]) {
  return ['org', '/org/agents/{agent_id}', params] as const
}

export function getOrgAgentsAgentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.agents>[0],
  options?: Parameters<ReturnType<typeof client.org.agents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.agents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgAgentsAgentIdQueryKey>
  >({
    queryKey: getOrgAgentsAgentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org
        .agents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgAgentsAgentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAgentsAgentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgAgentsAgentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgAgentsAgentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAgentsAgentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgAgentsAgentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteOrgAgentsAgentIdMutationKey() {
  return ['org', '/org/agents/{agent_id}', 'DELETE'] as const
}

export function getDeleteOrgAgentsAgentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.agents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org.agents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.org.agents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgAgentsAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.agents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.agents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.org.agents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.org.agents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrgAgentsAgentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrgAgentsAgentIdMutationKey() {
  return ['org', '/org/agents/{agent_id}', 'PATCH'] as const
}

export function getPatchOrgAgentsAgentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.agents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.agents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org.agents>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.org.agents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgAgentsAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.agents(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.agents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.agents>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.org.agents>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.org.agents>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrgAgentsAgentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrgAgentsAgentIdUpdateMutationKey() {
  return ['org', '/org/agents/{agent_id}/update', 'POST'] as const
}

export function getPostOrgAgentsAgentIdUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.agents>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.agents>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org.agents>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org.agents>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgAgentsAgentIdUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.agents(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgAgentsAgentIdUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.agents>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.agents>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.org.agents>['update']['post']>[0]
          options?: Parameters<ReturnType<typeof client.org.agents>['update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrgAgentsAgentIdUpdateMutationOptions<TError, TOnMutateResult>(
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

export function getOrgAssetsQueryKey(options?: Parameters<typeof client.org.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['org', '/org/assets', keyArgs] as const
}

export function getOrgAssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.org.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.assets.get>>['error'], null>,
>(options?: Parameters<typeof client.org.assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.org.assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgAssetsQueryKey>
  >({
    queryKey: getOrgAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgAssets<
  TData = Extract<Awaited<ReturnType<typeof client.org.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgAssets<
  TData = Extract<Awaited<ReturnType<typeof client.org.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrgAssetsBulkClearTagsMutationKey() {
  return ['org', '/org/assets/bulk/clearTags', 'POST'] as const
}

export function getPostOrgAssetsBulkClearTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.org.assets.bulk.clearTags.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.org.assets.bulk.clearTags.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.org.assets.bulk.clearTags.post>[0]
      options?: Parameters<typeof client.org.assets.bulk.clearTags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgAssetsBulkClearTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.assets.bulk.clearTags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgAssetsBulkClearTags<
  TError = Exclude<
    Awaited<ReturnType<typeof client.org.assets.bulk.clearTags.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.org.assets.bulk.clearTags.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.org.assets.bulk.clearTags.post>[0]
          options?: Parameters<typeof client.org.assets.bulk.clearTags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrgAssetsBulkClearTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrgAssetsBulkTagsMutationKey() {
  return ['org', '/org/assets/bulk/tags', 'PATCH'] as const
}

export function getPatchOrgAssetsBulkTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.org.assets.bulk.tags.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.org.assets.bulk.tags.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.org.assets.bulk.tags.patch>[0]
      options?: Parameters<typeof client.org.assets.bulk.tags.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgAssetsBulkTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.assets.bulk.tags.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgAssetsBulkTags<
  TError = Exclude<Awaited<ReturnType<typeof client.org.assets.bulk.tags.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.org.assets.bulk.tags.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.org.assets.bulk.tags.patch>[0]
          options?: Parameters<typeof client.org.assets.bulk.tags.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrgAssetsBulkTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgAssetsTopHwCsvQueryKey() {
  return ['org', '/org/assets/top.hw.csv'] as const
}

export function getOrgAssetsTopHwCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.hw.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.hw.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.org.assets)['top.hw.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.org.assets)['top.hw.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgAssetsTopHwCsvQueryKey>
  >({
    queryKey: getOrgAssetsTopHwCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.assets['top.hw.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgAssetsTopHwCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.hw.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.hw.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.assets)['top.hw.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsTopHwCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.assets)['top.hw.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgAssetsTopHwCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgAssetsTopHwCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.hw.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.hw.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.assets)['top.hw.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsTopHwCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.assets)['top.hw.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgAssetsTopHwCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgAssetsTopOsCsvQueryKey() {
  return ['org', '/org/assets/top.os.csv'] as const
}

export function getOrgAssetsTopOsCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.os.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.os.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.org.assets)['top.os.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.org.assets)['top.os.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgAssetsTopOsCsvQueryKey>
  >({
    queryKey: getOrgAssetsTopOsCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.assets['top.os.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgAssetsTopOsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.os.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.os.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.assets)['top.os.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsTopOsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.assets)['top.os.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgAssetsTopOsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgAssetsTopOsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.os.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.os.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.assets)['top.os.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsTopOsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.assets)['top.os.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgAssetsTopOsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgAssetsTopTagsCsvQueryKey() {
  return ['org', '/org/assets/top.tags.csv'] as const
}

export function getOrgAssetsTopTagsCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.tags.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.tags.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.org.assets)['top.tags.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.org.assets)['top.tags.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgAssetsTopTagsCsvQueryKey>
  >({
    queryKey: getOrgAssetsTopTagsCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.assets['top.tags.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgAssetsTopTagsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.tags.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.tags.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.assets)['top.tags.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsTopTagsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.assets)['top.tags.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgAssetsTopTagsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgAssetsTopTagsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.tags.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.tags.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.assets)['top.tags.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsTopTagsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.assets)['top.tags.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgAssetsTopTagsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgAssetsTopTypesCsvQueryKey() {
  return ['org', '/org/assets/top.types.csv'] as const
}

export function getOrgAssetsTopTypesCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.types.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.types.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.org.assets)['top.types.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.org.assets)['top.types.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgAssetsTopTypesCsvQueryKey>
  >({
    queryKey: getOrgAssetsTopTypesCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.assets['top.types.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgAssetsTopTypesCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.types.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.types.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.assets)['top.types.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsTopTypesCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.assets)['top.types.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgAssetsTopTypesCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgAssetsTopTypesCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.assets)['top.types.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.assets)['top.types.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.assets)['top.types.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsTopTypesCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.assets)['top.types.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgAssetsTopTypesCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgAssetsAssetIdQueryKey(params: Parameters<typeof client.org.assets>[0]) {
  return ['org', '/org/assets/{asset_id}', params] as const
}

export function getOrgAssetsAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.assets>[0],
  options?: Parameters<ReturnType<typeof client.org.assets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.assets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgAssetsAssetIdQueryKey>
  >({
    queryKey: getOrgAssetsAssetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgAssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgAssetsAssetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgAssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgAssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgAssetsAssetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteOrgAssetsAssetIdMutationKey() {
  return ['org', '/org/assets/{asset_id}', 'DELETE'] as const
}

export function getDeleteOrgAssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.org.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgAssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.assets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgAssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.assets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.org.assets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.org.assets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrgAssetsAssetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrgAssetsAssetIdCommentsMutationKey() {
  return ['org', '/org/assets/{asset_id}/comments', 'PATCH'] as const
}

export function getPatchOrgAssetsAssetIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.assets>['comments']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.assets>['comments']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org.assets>['comments']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.org.assets>['comments']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgAssetsAssetIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.assets(params).comments.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgAssetsAssetIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.assets>['comments']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.assets>['comments']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.org.assets>['comments']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.org.assets>['comments']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrgAssetsAssetIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getPatchOrgAssetsAssetIdTagsMutationKey() {
  return ['org', '/org/assets/{asset_id}/tags', 'PATCH'] as const
}

export function getPatchOrgAssetsAssetIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.assets>['tags']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.assets>['tags']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org.assets>['tags']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.org.assets>['tags']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgAssetsAssetIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.assets(params).tags.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgAssetsAssetIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.assets>['tags']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.assets>['tags']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.org.assets>['tags']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.org.assets>['tags']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrgAssetsAssetIdTagsMutationOptions<TError, TOnMutateResult>(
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

export function getOrgKeyQueryKey() {
  return ['org', '/org/key'] as const
}

export function getOrgKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.org.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.key.get>>['error'], null>,
>(options?: Parameters<typeof client.org.key.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.org.key.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgKeyQueryKey>
  >({
    queryKey: getOrgKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.key.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgKey<
  TData = Extract<Awaited<ReturnType<typeof client.org.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.key.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.key.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgKey<
  TData = Extract<Awaited<ReturnType<typeof client.org.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.key.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.key.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteOrgKeyMutationKey() {
  return ['org', '/org/key', 'DELETE'] as const
}

export function getDeleteOrgKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.org.key.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.org.key.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.org.key.delete>[0]
      options?: Parameters<typeof client.org.key.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.key.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgKey<
  TError = Exclude<Awaited<ReturnType<typeof client.org.key.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.org.key.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.org.key.delete>[0]
          options?: Parameters<typeof client.org.key.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrgKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrgKeyRotateMutationKey() {
  return ['org', '/org/key/rotate', 'PATCH'] as const
}

export function getPatchOrgKeyRotateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.org.key.rotate.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.org.key.rotate.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.org.key.rotate.patch>[0]
      options?: Parameters<typeof client.org.key.rotate.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgKeyRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.key.rotate.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgKeyRotate<
  TError = Exclude<Awaited<ReturnType<typeof client.org.key.rotate.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.org.key.rotate.patch>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.org.key.rotate.patch>[0]
          options?: Parameters<typeof client.org.key.rotate.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrgKeyRotateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgServicesQueryKey(options?: Parameters<typeof client.org.services.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['org', '/org/services', keyArgs] as const
}

export function getOrgServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.org.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.services.get>>['error'], null>,
>(options?: Parameters<typeof client.org.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.org.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgServicesQueryKey>
  >({
    queryKey: getOrgServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgServices<
  TData = Extract<Awaited<ReturnType<typeof client.org.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgServices<
  TData = Extract<Awaited<ReturnType<typeof client.org.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgServicesSubnetStatsCsvQueryKey(
  options?: Parameters<(typeof client.org.services)['subnet.stats.csv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['org', '/org/services/subnet.stats.csv', keyArgs] as const
}

export function getOrgServicesSubnetStatsCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['subnet.stats.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['subnet.stats.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.org.services)['subnet.stats.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.org.services)['subnet.stats.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgServicesSubnetStatsCsvQueryKey>
  >({
    queryKey: getOrgServicesSubnetStatsCsvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.services['subnet.stats.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgServicesSubnetStatsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['subnet.stats.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['subnet.stats.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.services)['subnet.stats.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesSubnetStatsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.services)['subnet.stats.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgServicesSubnetStatsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgServicesSubnetStatsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['subnet.stats.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['subnet.stats.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.services)['subnet.stats.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesSubnetStatsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.services)['subnet.stats.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgServicesSubnetStatsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgServicesTopProductsCsvQueryKey() {
  return ['org', '/org/services/top.products.csv'] as const
}

export function getOrgServicesTopProductsCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.products.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.products.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.org.services)['top.products.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.org.services)['top.products.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgServicesTopProductsCsvQueryKey>
  >({
    queryKey: getOrgServicesTopProductsCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.services['top.products.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgServicesTopProductsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.products.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.products.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.services)['top.products.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesTopProductsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.services)['top.products.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgServicesTopProductsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgServicesTopProductsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.products.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.products.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.services)['top.products.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesTopProductsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.services)['top.products.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgServicesTopProductsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgServicesTopProtocolsCsvQueryKey() {
  return ['org', '/org/services/top.protocols.csv'] as const
}

export function getOrgServicesTopProtocolsCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.protocols.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.protocols.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.org.services)['top.protocols.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.org.services)['top.protocols.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgServicesTopProtocolsCsvQueryKey>
  >({
    queryKey: getOrgServicesTopProtocolsCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.services['top.protocols.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgServicesTopProtocolsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.protocols.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.protocols.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.services)['top.protocols.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesTopProtocolsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.services)['top.protocols.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgServicesTopProtocolsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgServicesTopProtocolsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.protocols.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.protocols.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.services)['top.protocols.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesTopProtocolsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.services)['top.protocols.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgServicesTopProtocolsCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgServicesTopTcpCsvQueryKey() {
  return ['org', '/org/services/top.tcp.csv'] as const
}

export function getOrgServicesTopTcpCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.tcp.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.tcp.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.org.services)['top.tcp.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.org.services)['top.tcp.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgServicesTopTcpCsvQueryKey>
  >({
    queryKey: getOrgServicesTopTcpCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.services['top.tcp.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgServicesTopTcpCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.tcp.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.tcp.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.services)['top.tcp.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesTopTcpCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.services)['top.tcp.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgServicesTopTcpCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgServicesTopTcpCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.tcp.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.tcp.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.services)['top.tcp.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesTopTcpCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.services)['top.tcp.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgServicesTopTcpCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgServicesTopUdpCsvQueryKey() {
  return ['org', '/org/services/top.udp.csv'] as const
}

export function getOrgServicesTopUdpCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.udp.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.udp.csv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.org.services)['top.udp.csv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.org.services)['top.udp.csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgServicesTopUdpCsvQueryKey>
  >({
    queryKey: getOrgServicesTopUdpCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.services['top.udp.csv'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgServicesTopUdpCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.udp.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.udp.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.services)['top.udp.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesTopUdpCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.services)['top.udp.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgServicesTopUdpCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgServicesTopUdpCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.org.services)['top.udp.csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.org.services)['top.udp.csv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.org.services)['top.udp.csv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesTopUdpCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.org.services)['top.udp.csv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgServicesTopUdpCsvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgServicesServiceIdQueryKey(params: Parameters<typeof client.org.services>[0]) {
  return ['org', '/org/services/{service_id}', params] as const
}

export function getOrgServicesServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.services>[0],
  options?: Parameters<ReturnType<typeof client.org.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgServicesServiceIdQueryKey>
  >({
    queryKey: getOrgServicesServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.services>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrgServicesServiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrgServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.services>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgServicesServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrgServicesServiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteOrgServicesServiceIdMutationKey() {
  return ['org', '/org/services/{service_id}', 'DELETE'] as const
}

export function getDeleteOrgServicesServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.services>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org.services>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.org.services>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgServicesServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.services(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.services>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.services>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.org.services>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.org.services>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrgServicesServiceIdMutationOptions<TError, TOnMutateResult>(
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

export function getOrgSitesQueryKey() {
  return ['org', '/org/sites'] as const
}

export function getOrgSitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.org.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.org.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.org.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgSitesQueryKey>
  >({
    queryKey: getOrgSitesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgSites<
  TData = Extract<Awaited<ReturnType<typeof client.org.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgSites<
  TData = Extract<Awaited<ReturnType<typeof client.org.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutOrgSitesMutationKey() {
  return ['org', '/org/sites', 'PUT'] as const
}

export function getPutOrgSitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.org.sites.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.org.sites.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.org.sites.put>[0]
      options?: Parameters<typeof client.org.sites.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.sites.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgSites<
  TError = Exclude<Awaited<ReturnType<typeof client.org.sites.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.org.sites.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.org.sites.put>[0]
          options?: Parameters<typeof client.org.sites.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrgSitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgSitesSiteIdQueryKey(params: Parameters<typeof client.org.sites>[0]) {
  return ['org', '/org/sites/{site_id}', params] as const
}

export function getOrgSitesSiteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.sites>[0],
  options?: Parameters<ReturnType<typeof client.org.sites>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.sites>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgSitesSiteIdQueryKey>
  >({
    queryKey: getOrgSitesSiteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org
        .sites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgSitesSiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgSitesSiteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgSitesSiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgSitesSiteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteOrgSitesSiteIdMutationKey() {
  return ['org', '/org/sites/{site_id}', 'DELETE'] as const
}

export function getDeleteOrgSitesSiteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.sites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org.sites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.org.sites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.sites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgSitesSiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.sites>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.org.sites>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.org.sites>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrgSitesSiteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrgSitesSiteIdMutationKey() {
  return ['org', '/org/sites/{site_id}', 'PATCH'] as const
}

export function getPatchOrgSitesSiteIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.sites>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org.sites>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.org.sites>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.sites(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgSitesSiteId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.sites>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.org.sites>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.org.sites>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrgSitesSiteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutOrgSitesSiteIdImportMutationKey() {
  return ['org', '/org/sites/{site_id}/import', 'PUT'] as const
}

export function getPutOrgSitesSiteIdImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['import']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.sites>['import']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org.sites>['import']['put']>[0]
      options?: Parameters<ReturnType<typeof client.org.sites>['import']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgSitesSiteIdImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.sites(params).import.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgSitesSiteIdImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['import']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.sites>['import']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.org.sites>['import']['put']>[0]
          options?: Parameters<ReturnType<typeof client.org.sites>['import']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrgSitesSiteIdImportMutationOptions<TError, TOnMutateResult>(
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

export function getPutOrgSitesSiteIdImportNessusMutationKey() {
  return ['org', '/org/sites/{site_id}/import/nessus', 'PUT'] as const
}

export function getPutOrgSitesSiteIdImportNessusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['import']['nessus']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.sites>['import']['nessus']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org.sites>['import']['nessus']['put']>[0]
      options?: Parameters<ReturnType<typeof client.org.sites>['import']['nessus']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgSitesSiteIdImportNessusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.sites(params).import.nessus.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgSitesSiteIdImportNessus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['import']['nessus']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.sites>['import']['nessus']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.org.sites>['import']['nessus']['put']>[0]
          options?: Parameters<ReturnType<typeof client.org.sites>['import']['nessus']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrgSitesSiteIdImportNessusMutationOptions<TError, TOnMutateResult>(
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

export function getPutOrgSitesSiteIdScanMutationKey() {
  return ['org', '/org/sites/{site_id}/scan', 'PUT'] as const
}

export function getPutOrgSitesSiteIdScanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['scan']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.sites>['scan']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org.sites>['scan']['put']>[0]
      options?: Parameters<ReturnType<typeof client.org.sites>['scan']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgSitesSiteIdScanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.sites(params).scan.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgSitesSiteIdScan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.sites>['scan']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.sites>['scan']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.org.sites>['scan']['put']>[0]
          options?: Parameters<ReturnType<typeof client.org.sites>['scan']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrgSitesSiteIdScanMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgTasksQueryKey(options?: Parameters<typeof client.org.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['org', '/org/tasks', keyArgs] as const
}

export function getOrgTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.org.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.org.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.org.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgTasksQueryKey>
  >({
    queryKey: getOrgTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgTasks<
  TData = Extract<Awaited<ReturnType<typeof client.org.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgTasks<
  TData = Extract<Awaited<ReturnType<typeof client.org.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgTasksTaskIdQueryKey(params: Parameters<typeof client.org.tasks>[0]) {
  return ['org', '/org/tasks/{task_id}', params] as const
}

export function getOrgTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: Parameters<ReturnType<typeof client.org.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgTasksTaskIdQueryKey>
  >({
    queryKey: getOrgTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchOrgTasksTaskIdMutationKey() {
  return ['org', '/org/tasks/{task_id}', 'PATCH'] as const
}

export function getPatchOrgTasksTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.tasks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org.tasks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.org.tasks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.tasks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.org.tasks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.org.tasks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrgTasksTaskIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgTasksTaskIdChangesQueryKey(params: Parameters<typeof client.org.tasks>[0]) {
  return ['org', '/org/tasks/{task_id}/changes', params] as const
}

export function getOrgTasksTaskIdChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: Parameters<ReturnType<typeof client.org.tasks>['changes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.tasks>['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgTasksTaskIdChangesQueryKey>
  >({
    queryKey: getOrgTasksTaskIdChangesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org
        .tasks(params)
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgTasksTaskIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgTasksTaskIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.tasks>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrgTasksTaskIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrgTasksTaskIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgTasksTaskIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.tasks>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrgTasksTaskIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrgTasksTaskIdDataQueryKey(params: Parameters<typeof client.org.tasks>[0]) {
  return ['org', '/org/tasks/{task_id}/data', params] as const
}

export function getOrgTasksTaskIdDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: Parameters<ReturnType<typeof client.org.tasks>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.tasks>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgTasksTaskIdDataQueryKey>
  >({
    queryKey: getOrgTasksTaskIdDataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org
        .tasks(params)
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgTasksTaskIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgTasksTaskIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.tasks>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgTasksTaskIdDataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgTasksTaskIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgTasksTaskIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.tasks>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgTasksTaskIdDataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrgTasksTaskIdHideMutationKey() {
  return ['org', '/org/tasks/{task_id}/hide', 'POST'] as const
}

export function getPostOrgTasksTaskIdHideMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['hide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.tasks>['hide']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org.tasks>['hide']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org.tasks>['hide']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgTasksTaskIdHideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.tasks(params).hide.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgTasksTaskIdHide<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['hide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['hide']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.org.tasks>['hide']['post']>[0]
          options?: Parameters<ReturnType<typeof client.org.tasks>['hide']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrgTasksTaskIdHideMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgTasksTaskIdLogQueryKey(params: Parameters<typeof client.org.tasks>[0]) {
  return ['org', '/org/tasks/{task_id}/log', params] as const
}

export function getOrgTasksTaskIdLogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: Parameters<ReturnType<typeof client.org.tasks>['log']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.tasks>['log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgTasksTaskIdLogQueryKey>
  >({
    queryKey: getOrgTasksTaskIdLogQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org
        .tasks(params)
        .log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgTasksTaskIdLog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgTasksTaskIdLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.tasks>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgTasksTaskIdLogQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgTasksTaskIdLog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgTasksTaskIdLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.tasks>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgTasksTaskIdLogQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrgTasksTaskIdStopMutationKey() {
  return ['org', '/org/tasks/{task_id}/stop', 'POST'] as const
}

export function getPostOrgTasksTaskIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.tasks>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org.tasks>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org.tasks>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgTasksTaskIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.tasks(params).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgTasksTaskIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.tasks>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.tasks>['stop']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.org.tasks>['stop']['post']>[0]
          options?: Parameters<ReturnType<typeof client.org.tasks>['stop']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrgTasksTaskIdStopMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgWirelessQueryKey(options?: Parameters<typeof client.org.wireless.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['org', '/org/wireless', keyArgs] as const
}

export function getOrgWirelessQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.org.wireless.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.wireless.get>>['error'], null>,
>(options?: Parameters<typeof client.org.wireless.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.org.wireless.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgWirelessQueryKey>
  >({
    queryKey: getOrgWirelessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.wireless.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgWireless<
  TData = Extract<Awaited<ReturnType<typeof client.org.wireless.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.wireless.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.wireless.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgWirelessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.wireless.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgWirelessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgWireless<
  TData = Extract<Awaited<ReturnType<typeof client.org.wireless.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.wireless.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.wireless.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgWirelessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.wireless.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgWirelessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrgWirelessWirelessIdQueryKey(
  params: Parameters<typeof client.org.wireless>[0],
) {
  return ['org', '/org/wireless/{wireless_id}', params] as const
}

export function getOrgWirelessWirelessIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.wireless>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.wireless>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.wireless>[0],
  options?: Parameters<ReturnType<typeof client.org.wireless>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.wireless>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgWirelessWirelessIdQueryKey>
  >({
    queryKey: getOrgWirelessWirelessIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org
        .wireless(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgWirelessWirelessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.wireless>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.wireless>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.wireless>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.wireless>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgWirelessWirelessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.wireless>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrgWirelessWirelessIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrgWirelessWirelessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org.wireless>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.wireless>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org.wireless>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.wireless>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgWirelessWirelessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org.wireless>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrgWirelessWirelessIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteOrgWirelessWirelessIdMutationKey() {
  return ['org', '/org/wireless/{wireless_id}', 'DELETE'] as const
}

export function getDeleteOrgWirelessWirelessIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.wireless>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.org.wireless>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org.wireless>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org.wireless>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.org.wireless>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgWirelessWirelessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.wireless(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgWirelessWirelessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org.wireless>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.org.wireless>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org.wireless>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.org.wireless>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.org.wireless>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrgWirelessWirelessIdMutationOptions<TError, TOnMutateResult>(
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

export function getReleasesAgentVersionQueryKey() {
  return ['releases', '/releases/agent/version'] as const
}

export function getReleasesAgentVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.releases.agent.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.releases.agent.version.get>>['error'], null>,
>(options?: Parameters<typeof client.releases.agent.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.releases.agent.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReleasesAgentVersionQueryKey>
  >({
    queryKey: getReleasesAgentVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.releases.agent.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReleasesAgentVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.releases.agent.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.releases.agent.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.releases.agent.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReleasesAgentVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.releases.agent.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReleasesAgentVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReleasesAgentVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.releases.agent.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.releases.agent.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.releases.agent.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReleasesAgentVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.releases.agent.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReleasesAgentVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReleasesPlatformVersionQueryKey() {
  return ['releases', '/releases/platform/version'] as const
}

export function getReleasesPlatformVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.releases.platform.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.releases.platform.version.get>>['error'], null>,
>(options?: Parameters<typeof client.releases.platform.version.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.releases.platform.version.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReleasesPlatformVersionQueryKey>
  >({
    queryKey: getReleasesPlatformVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.releases.platform.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReleasesPlatformVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.releases.platform.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.releases.platform.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.releases.platform.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReleasesPlatformVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.releases.platform.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReleasesPlatformVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReleasesPlatformVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.releases.platform.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.releases.platform.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.releases.platform.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReleasesPlatformVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.releases.platform.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReleasesPlatformVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReleasesScannerVersionQueryKey() {
  return ['releases', '/releases/scanner/version'] as const
}

export function getReleasesScannerVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.releases.scanner.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.releases.scanner.version.get>>['error'], null>,
>(options?: Parameters<typeof client.releases.scanner.version.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.releases.scanner.version.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReleasesScannerVersionQueryKey>
  >({
    queryKey: getReleasesScannerVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.releases.scanner.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReleasesScannerVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.releases.scanner.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.releases.scanner.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.releases.scanner.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReleasesScannerVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.releases.scanner.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReleasesScannerVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReleasesScannerVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.releases.scanner.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.releases.scanner.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.releases.scanner.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReleasesScannerVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.releases.scanner.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReleasesScannerVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
