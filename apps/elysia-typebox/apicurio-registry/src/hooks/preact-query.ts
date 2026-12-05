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

export function getAdminKey() {
  return ['admin'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getIdsKey() {
  return ['ids'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getXCodegenContextRootKey() {
  return ['x-codegen-contextRoot'] as const
}

export function getIdsGlobalIdsGlobalIdQueryKey(
  params: Parameters<typeof client.ids.globalIds>[0],
  options?: Parameters<ReturnType<typeof client.ids.globalIds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ids', '/ids/globalIds/{globalId}', params, keyArgs] as const
}

export function getIdsGlobalIdsGlobalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.globalIds>[0],
  options?: Parameters<ReturnType<typeof client.ids.globalIds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdsGlobalIdsGlobalIdQueryKey>
  >({
    queryKey: getIdsGlobalIdsGlobalIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ids
        .globalIds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdsGlobalIdsGlobalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.globalIds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsGlobalIdsGlobalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.globalIds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdsGlobalIdsGlobalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdsGlobalIdsGlobalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.globalIds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsGlobalIdsGlobalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.globalIds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdsGlobalIdsGlobalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminArtifactTypesQueryKey() {
  return ['admin', '/admin/artifactTypes'] as const
}

export function getAdminArtifactTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.artifactTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.artifactTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.artifactTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.artifactTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminArtifactTypesQueryKey>
  >({
    queryKey: getAdminArtifactTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.artifactTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminArtifactTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.artifactTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.artifactTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.artifactTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminArtifactTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.artifactTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminArtifactTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminArtifactTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.artifactTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.artifactTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.artifactTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminArtifactTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.artifactTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminArtifactTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdminRulesQueryKey() {
  return ['admin', '/admin/rules'] as const
}

export function getAdminRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRulesQueryKey>
  >({
    queryKey: getAdminRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminRules<
  TData = Extract<Awaited<ReturnType<typeof client.admin.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminRules<
  TData = Extract<Awaited<ReturnType<typeof client.admin.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminRulesMutationKey() {
  return ['admin', '/admin/rules', 'POST'] as const
}

export function getPostAdminRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.rules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.rules.post>[0]
      options?: Parameters<typeof client.admin.rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRules<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.rules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.rules.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.rules.post>[0]
          options?: Parameters<typeof client.admin.rules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminRulesMutationKey() {
  return ['admin', '/admin/rules', 'DELETE'] as const
}

export function getDeleteAdminRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.rules.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.rules.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.admin.rules.delete>[0]
      options?: Parameters<typeof client.admin.rules.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.rules.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminRules<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.rules.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.rules.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.admin.rules.delete>[0]
          options?: Parameters<typeof client.admin.rules.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminRulesRuleQueryKey(params: Parameters<typeof client.admin.rules>[0]) {
  return ['admin', '/admin/rules/{rule}', params] as const
}

export function getAdminRulesRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.rules>[0],
  options?: Parameters<ReturnType<typeof client.admin.rules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.rules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRulesRuleQueryKey>
  >({
    queryKey: getAdminRulesRuleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminRulesRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRulesRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminRulesRuleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminRulesRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRulesRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminRulesRuleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAdminRulesRuleMutationKey() {
  return ['admin', '/admin/rules/{rule}', 'PUT'] as const
}

export function getPutAdminRulesRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.rules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.rules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.rules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminRulesRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.rules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminRulesRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.rules>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.rules>['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.rules>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminRulesRuleMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminRulesRuleMutationKey() {
  return ['admin', '/admin/rules/{rule}', 'DELETE'] as const
}

export function getDeleteAdminRulesRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRulesRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.rules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminRulesRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.rules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.rules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.rules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminRulesRuleMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemInfoQueryKey() {
  return ['system', '/system/info'] as const
}

export function getSystemInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(options?: Parameters<typeof client.system.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemInfoQueryKey>
  >({
    queryKey: getSystemInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchArtifactsQueryKey(
  options?: Parameters<typeof client.search.artifacts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/artifacts', keyArgs] as const
}

export function getSearchArtifactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.artifacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.artifacts.get>>['error'], null>,
>(options?: Parameters<typeof client.search.artifacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.artifacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchArtifactsQueryKey>
  >({
    queryKey: getSearchArtifactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.artifacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchArtifacts<
  TData = Extract<Awaited<ReturnType<typeof client.search.artifacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.artifacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.artifacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchArtifactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.artifacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSearchArtifactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchArtifacts<
  TData = Extract<Awaited<ReturnType<typeof client.search.artifacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.artifacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.artifacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchArtifactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.artifacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSearchArtifactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSearchArtifactsMutationKey() {
  return ['search', '/search/artifacts', 'POST'] as const
}

export function getPostSearchArtifactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.artifacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.artifacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.artifacts.post>[0]
      options?: Parameters<typeof client.search.artifacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchArtifactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.artifacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchArtifacts<
  TError = Exclude<Awaited<ReturnType<typeof client.search.artifacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.search.artifacts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.search.artifacts.post>[0]
          options?: Parameters<typeof client.search.artifacts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchArtifactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminExportQueryKey(options?: Parameters<typeof client.admin.export.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/export', keyArgs] as const
}

export function getAdminExportQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.export.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminExportQueryKey>
  >({
    queryKey: getAdminExportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminExport<
  TData = Extract<Awaited<ReturnType<typeof client.admin.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminExportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminExport<
  TData = Extract<Awaited<ReturnType<typeof client.admin.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminExportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminImportMutationKey() {
  return ['admin', '/admin/import', 'POST'] as const
}

export function getPostAdminImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.import.post>[0]
      options?: Parameters<typeof client.admin.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminImport<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.import.post>[0]
          options?: Parameters<typeof client.admin.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutGroupsGroupIdArtifactsArtifactIdStateMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/state', 'PUT'] as const
}

export function getPutGroupsGroupIdArtifactsArtifactIdStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['state']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['state']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['state']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['state']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdArtifactsArtifactIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsGroupIdArtifactsArtifactIdState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['state']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['state']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['state']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['state']['put']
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
  const mutationDefaults = getPutGroupsGroupIdArtifactsArtifactIdStateMutationOptions<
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

export function getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
) {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}/meta',
    params,
    params2,
    params3,
  ] as const
}

export function getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['meta']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['meta']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['meta']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
      >['meta']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaQueryOptions<TData, TError>(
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

export function useSuspenseGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['meta']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
      >['meta']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaQueryOptions<TData, TError>(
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

export function getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaMutationKey() {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}/meta',
    'PUT',
  ] as const
}

export function getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['meta']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .meta.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['meta']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['meta']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['meta']['put']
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
  const mutationDefaults = getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaMutationOptions<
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

export function getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaMutationKey() {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}/meta',
    'DELETE',
  ] as const
}

export function getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['meta']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .meta.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['meta']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['meta']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['meta']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['meta']['delete']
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
    getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMetaMutationOptions<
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

export function getGroupsGroupIdArtifactsArtifactIdVersionsVersionQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getGroupsGroupIdArtifactsArtifactIdVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsArtifactIdVersionsVersionQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifactsArtifactIdVersionsVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdVersionsVersionQueryOptions<TData, TError>(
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

export function useSuspenseGroupsGroupIdArtifactsArtifactIdVersionsVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdVersionsVersionQueryOptions<TData, TError>(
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

export function getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMutationKey() {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}',
    'DELETE',
  ] as const
}

export function getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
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
  const mutationDefaults = getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMutationOptions<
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

export function getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionStateMutationKey() {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}/state',
    'PUT',
  ] as const
}

export function getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['state']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['state']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['state']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['state']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsGroupIdArtifactsArtifactIdVersionsVersionState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['state']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['state']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['state']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['state']['put']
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
    getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionStateMutationOptions<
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

export function getGroupsGroupIdArtifactsArtifactIdRulesQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/rules', params, params2] as const
}

export function getGroupsGroupIdArtifactsArtifactIdRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdRulesQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsArtifactIdRulesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifactsArtifactIdRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdRulesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsGroupIdArtifactsArtifactIdRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdRulesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupsGroupIdArtifactsArtifactIdRulesMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/rules', 'POST'] as const
}

export function getPostGroupsGroupIdArtifactsArtifactIdRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdArtifactsArtifactIdRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdArtifactsArtifactIdRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['post']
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
  const mutationDefaults = getPostGroupsGroupIdArtifactsArtifactIdRulesMutationOptions<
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

export function getDeleteGroupsGroupIdArtifactsArtifactIdRulesMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/rules', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdArtifactsArtifactIdRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdArtifactsArtifactIdRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .rules.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdArtifactsArtifactIdRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']['delete']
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
  const mutationDefaults = getDeleteGroupsGroupIdArtifactsArtifactIdRulesMutationOptions<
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

export function getGroupsGroupIdArtifactsArtifactIdRulesRuleQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>[0],
) {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/rules/{rule}',
    params,
    params2,
    params3,
  ] as const
}

export function getGroupsGroupIdArtifactsArtifactIdRulesRuleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdRulesRuleQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsArtifactIdRulesRuleQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .rules(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifactsArtifactIdRulesRule<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdRulesRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdRulesRuleQueryOptions<TData, TError>(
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

export function useSuspenseGroupsGroupIdArtifactsArtifactIdRulesRule<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdRulesRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdRulesRuleQueryOptions<TData, TError>(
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

export function getPutGroupsGroupIdArtifactsArtifactIdRulesRuleMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/rules/{rule}', 'PUT'] as const
}

export function getPutGroupsGroupIdArtifactsArtifactIdRulesRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdArtifactsArtifactIdRulesRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .rules(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsGroupIdArtifactsArtifactIdRulesRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['put']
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
  const mutationDefaults = getPutGroupsGroupIdArtifactsArtifactIdRulesRuleMutationOptions<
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

export function getDeleteGroupsGroupIdArtifactsArtifactIdRulesRuleMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/rules/{rule}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdArtifactsArtifactIdRulesRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdArtifactsArtifactIdRulesRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .rules(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdArtifactsArtifactIdRulesRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['rules']>['delete']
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
  const mutationDefaults = getDeleteGroupsGroupIdArtifactsArtifactIdRulesRuleMutationOptions<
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

export function getAdminRoleMappingsPrincipalIdQueryKey(
  params: Parameters<typeof client.admin.roleMappings>[0],
) {
  return ['admin', '/admin/roleMappings/{principalId}', params] as const
}

export function getAdminRoleMappingsPrincipalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.roleMappings>[0],
  options?: Parameters<ReturnType<typeof client.admin.roleMappings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRoleMappingsPrincipalIdQueryKey>
  >({
    queryKey: getAdminRoleMappingsPrincipalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .roleMappings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminRoleMappingsPrincipalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.roleMappings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRoleMappingsPrincipalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.roleMappings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminRoleMappingsPrincipalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminRoleMappingsPrincipalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.roleMappings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRoleMappingsPrincipalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.roleMappings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminRoleMappingsPrincipalIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminRoleMappingsPrincipalIdMutationKey() {
  return ['admin', '/admin/roleMappings/{principalId}', 'PUT'] as const
}

export function getPutAdminRoleMappingsPrincipalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.roleMappings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.roleMappings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.roleMappings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminRoleMappingsPrincipalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.roleMappings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminRoleMappingsPrincipalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.roleMappings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.roleMappings>['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.roleMappings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminRoleMappingsPrincipalIdMutationOptions<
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

export function getDeleteAdminRoleMappingsPrincipalIdMutationKey() {
  return ['admin', '/admin/roleMappings/{principalId}', 'DELETE'] as const
}

export function getDeleteAdminRoleMappingsPrincipalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.roleMappings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.roleMappings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.roleMappings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRoleMappingsPrincipalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.roleMappings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminRoleMappingsPrincipalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.roleMappings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.roleMappings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.roleMappings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.roleMappings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminRoleMappingsPrincipalIdMutationOptions<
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

export function getAdminRoleMappingsQueryKey() {
  return ['admin', '/admin/roleMappings'] as const
}

export function getAdminRoleMappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.roleMappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.roleMappings.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.roleMappings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.roleMappings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminRoleMappingsQueryKey>
  >({
    queryKey: getAdminRoleMappingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.roleMappings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminRoleMappings<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.roleMappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.roleMappings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.roleMappings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRoleMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.roleMappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminRoleMappingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminRoleMappings<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.roleMappings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.roleMappings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.roleMappings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminRoleMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.roleMappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminRoleMappingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminRoleMappingsMutationKey() {
  return ['admin', '/admin/roleMappings', 'POST'] as const
}

export function getPostAdminRoleMappingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.roleMappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.roleMappings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.roleMappings.post>[0]
      options?: Parameters<typeof client.admin.roleMappings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRoleMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.roleMappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRoleMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.roleMappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.roleMappings.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.admin.roleMappings.post>[0]
          options?: Parameters<typeof client.admin.roleMappings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminRoleMappingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersMeQueryKey() {
  return ['users', '/users/me'] as const
}

export function getUsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersMeQueryKey>
  >({
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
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
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIdsContentHashesContentHashReferencesQueryKey(
  params: Parameters<typeof client.ids.contentHashes>[0],
) {
  return ['ids', '/ids/contentHashes/{contentHash}/references', params] as const
}

export function getIdsContentHashesContentHashReferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentHashes>[0],
  options?: Parameters<ReturnType<typeof client.ids.contentHashes>['references']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['references']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdsContentHashesContentHashReferencesQueryKey>
  >({
    queryKey: getIdsContentHashesContentHashReferencesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ids
        .contentHashes(params)
        .references.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdsContentHashesContentHashReferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentHashes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['references']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsContentHashesContentHashReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.contentHashes>['references']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdsContentHashesContentHashReferencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdsContentHashesContentHashReferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentHashes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['references']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsContentHashesContentHashReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.contentHashes>['references']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdsContentHashesContentHashReferencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIdsContentIdsContentIdReferencesQueryKey(
  params: Parameters<typeof client.ids.contentIds>[0],
) {
  return ['ids', '/ids/contentIds/{contentId}/references', params] as const
}

export function getIdsContentIdsContentIdReferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentIds>[0],
  options?: Parameters<ReturnType<typeof client.ids.contentIds>['references']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['references']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdsContentIdsContentIdReferencesQueryKey>
  >({
    queryKey: getIdsContentIdsContentIdReferencesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ids
        .contentIds(params)
        .references.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdsContentIdsContentIdReferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentIds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['references']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsContentIdsContentIdReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.contentIds>['references']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdsContentIdsContentIdReferencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdsContentIdsContentIdReferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentIds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['references']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsContentIdsContentIdReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.contentIds>['references']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdsContentIdsContentIdReferencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIdsGlobalIdsGlobalIdReferencesQueryKey(
  params: Parameters<typeof client.ids.globalIds>[0],
) {
  return ['ids', '/ids/globalIds/{globalId}/references', params] as const
}

export function getIdsGlobalIdsGlobalIdReferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.globalIds>[0],
  options?: Parameters<ReturnType<typeof client.ids.globalIds>['references']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['references']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdsGlobalIdsGlobalIdReferencesQueryKey>
  >({
    queryKey: getIdsGlobalIdsGlobalIdReferencesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ids
        .globalIds(params)
        .references.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdsGlobalIdsGlobalIdReferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.globalIds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['references']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsGlobalIdsGlobalIdReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.globalIds>['references']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdsGlobalIdsGlobalIdReferencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdsGlobalIdsGlobalIdReferences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['references']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['references']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.globalIds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.globalIds>['references']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsGlobalIdsGlobalIdReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.globalIds>['references']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdsGlobalIdsGlobalIdReferencesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
) {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}/references',
    params,
    params2,
    params3,
  ] as const
}

export function getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['references']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['references']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
    >['references']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['references']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .references.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifactsArtifactIdVersionsVersionReferences<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['references']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['references']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['references']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
      >['references']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesQueryOptions<TData, TError>(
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

export function useSuspenseGroupsGroupIdArtifactsArtifactIdVersionsVersionReferences<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['references']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['references']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['references']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
      >['references']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferencesQueryOptions<TData, TError>(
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

export function getAdminConfigPropertiesQueryKey() {
  return ['admin', '/admin/config/properties'] as const
}

export function getAdminConfigPropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.config.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.properties.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.config.properties.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.admin.config.properties.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConfigPropertiesQueryKey>
  >({
    queryKey: getAdminConfigPropertiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.config.properties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminConfigProperties<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.config.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.properties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.config.properties.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConfigPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.config.properties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminConfigPropertiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminConfigProperties<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.config.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.config.properties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.admin.config.properties.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConfigPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.config.properties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminConfigPropertiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdminConfigPropertiesPropertyNameQueryKey(
  params: Parameters<typeof client.admin.config.properties>[0],
) {
  return ['admin', '/admin/config/properties/{propertyName}', params] as const
}

export function getAdminConfigPropertiesPropertyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.config.properties>[0],
  options?: Parameters<ReturnType<typeof client.admin.config.properties>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConfigPropertiesPropertyNameQueryKey>
  >({
    queryKey: getAdminConfigPropertiesPropertyNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.config
        .properties(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminConfigPropertiesPropertyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.config.properties>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConfigPropertiesPropertyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.config.properties>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAdminConfigPropertiesPropertyNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminConfigPropertiesPropertyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.config.properties>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConfigPropertiesPropertyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.config.properties>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAdminConfigPropertiesPropertyNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminConfigPropertiesPropertyNameMutationKey() {
  return ['admin', '/admin/config/properties/{propertyName}', 'PUT'] as const
}

export function getPutAdminConfigPropertiesPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.config.properties>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.config.properties>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.config.properties>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminConfigPropertiesPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.properties(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminConfigPropertiesPropertyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.config.properties>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.config.properties>['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.config.properties>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminConfigPropertiesPropertyNameMutationOptions<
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

export function getDeleteAdminConfigPropertiesPropertyNameMutationKey() {
  return ['admin', '/admin/config/properties/{propertyName}', 'DELETE'] as const
}

export function getDeleteAdminConfigPropertiesPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.config.properties>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.config.properties>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.config.properties>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminConfigPropertiesPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.config.properties(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminConfigPropertiesPropertyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.config.properties>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.config.properties>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.config.properties>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.admin.config.properties>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminConfigPropertiesPropertyNameMutationOptions<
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

export function getSystemLimitsQueryKey() {
  return ['system', '/system/limits'] as const
}

export function getSystemLimitsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.limits.get>>['error'], null>,
>(options?: Parameters<typeof client.system.limits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.limits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemLimitsQueryKey>
  >({
    queryKey: getSystemLimitsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemLimits<
  TData = Extract<Awaited<ReturnType<typeof client.system.limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.limits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSystemLimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemLimits<
  TData = Extract<Awaited<ReturnType<typeof client.system.limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.limits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSystemLimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsGroupIdArtifactsArtifactIdQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}', params, params2, keyArgs] as const
}

export function getGroupsGroupIdArtifactsArtifactIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsArtifactIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifactsArtifactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsGroupIdArtifactsArtifactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutGroupsGroupIdArtifactsArtifactIdMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}', 'PUT'] as const
}

export function getPutGroupsGroupIdArtifactsArtifactIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdArtifactsArtifactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).artifacts(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsGroupIdArtifactsArtifactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsGroupIdArtifactsArtifactIdMutationOptions<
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

export function getDeleteGroupsGroupIdArtifactsArtifactIdMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdArtifactsArtifactIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdArtifactsArtifactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).artifacts(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdArtifactsArtifactId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['delete']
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
  const mutationDefaults = getDeleteGroupsGroupIdArtifactsArtifactIdMutationOptions<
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

export function getGroupsGroupIdArtifactsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['artifacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{groupId}/artifacts', params, keyArgs] as const
}

export function getGroupsGroupIdArtifactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['artifacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['artifacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsGroupIdArtifacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['artifacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupsGroupIdArtifactsMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts', 'POST'] as const
}

export function getPostGroupsGroupIdArtifactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['artifacts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['artifacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdArtifactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).artifacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdArtifacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['artifacts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['artifacts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsGroupIdArtifactsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteGroupsGroupIdArtifactsMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdArtifactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['artifacts']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['artifacts']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdArtifactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).artifacts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdArtifacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['artifacts']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['artifacts']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['artifacts']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsGroupIdArtifactsMutationOptions<TError, TOnMutateResult>(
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

export function getPutGroupsGroupIdArtifactsArtifactIdTestMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/test', 'PUT'] as const
}

export function getPutGroupsGroupIdArtifactsArtifactIdTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['test']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['test']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['test']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['test']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdArtifactsArtifactIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).artifacts(params2).test.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsGroupIdArtifactsArtifactIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['test']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['test']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['test']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['test']['put']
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
  const mutationDefaults = getPutGroupsGroupIdArtifactsArtifactIdTestMutationOptions<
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

export function getGroupsGroupIdArtifactsArtifactIdVersionsQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getGroupsGroupIdArtifactsArtifactIdVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsArtifactIdVersionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifactsArtifactIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsGroupIdArtifactsArtifactIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupsGroupIdArtifactsArtifactIdVersionsMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/versions', 'POST'] as const
}

export function getPostGroupsGroupIdArtifactsArtifactIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdArtifactsArtifactIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdArtifactsArtifactIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']['post']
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
  const mutationDefaults = getPostGroupsGroupIdArtifactsArtifactIdVersionsMutationOptions<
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

export function getGroupsGroupIdArtifactsArtifactIdOwnerQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/owner', params, params2] as const
}

export function getGroupsGroupIdArtifactsArtifactIdOwnerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdOwnerQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsArtifactIdOwnerQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .owner.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifactsArtifactIdOwner<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdOwnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdOwnerQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsGroupIdArtifactsArtifactIdOwner<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdOwnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdOwnerQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutGroupsGroupIdArtifactsArtifactIdOwnerMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/owner', 'PUT'] as const
}

export function getPutGroupsGroupIdArtifactsArtifactIdOwnerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdArtifactsArtifactIdOwnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .owner.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsGroupIdArtifactsArtifactIdOwner<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['owner']['put']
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
  const mutationDefaults = getPutGroupsGroupIdArtifactsArtifactIdOwnerMutationOptions<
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

export function getGroupsGroupIdQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{groupId}', params] as const
}

export function getGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdQueryKey>
  >({
    queryKey: getGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{groupId}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.post>[0]
          options?: Parameters<typeof client.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsGroupIdArtifactsArtifactIdMetaQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/meta', params, params2] as const
}

export function getGroupsGroupIdArtifactsArtifactIdMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdMetaQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsArtifactIdMetaQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifactsArtifactIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdMetaQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsGroupIdArtifactsArtifactIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdMetaQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutGroupsGroupIdArtifactsArtifactIdMetaMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/meta', 'PUT'] as const
}

export function getPutGroupsGroupIdArtifactsArtifactIdMetaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsGroupIdArtifactsArtifactIdMetaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).artifacts(params2).meta.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsGroupIdArtifactsArtifactIdMeta<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['put']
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
  const mutationDefaults = getPutGroupsGroupIdArtifactsArtifactIdMetaMutationOptions<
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

export function getPostGroupsGroupIdArtifactsArtifactIdMetaMutationKey() {
  return ['groups', '/groups/{groupId}/artifacts/{artifactId}/meta', 'POST'] as const
}

export function getPostGroupsGroupIdArtifactsArtifactIdMetaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdArtifactsArtifactIdMetaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .meta.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdArtifactsArtifactIdMeta<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['meta']['post']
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
  const mutationDefaults = getPostGroupsGroupIdArtifactsArtifactIdMetaMutationOptions<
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

export function getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsQueryKey(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
) {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}/comments',
    params,
    params2,
    params3,
  ] as const
}

export function getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
    >['comments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['comments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsQueryKey>
  >({
    queryKey: getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupIdArtifactsArtifactIdVersionsVersionComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['comments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
      >['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsQueryOptions<TData, TError>(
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

export function useSuspenseGroupsGroupIdArtifactsArtifactIdVersionsVersionComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['comments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
      >['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsQueryOptions<TData, TError>(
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

export function getPostGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsMutationKey() {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}/comments',
    'POST',
  ] as const
}

export function getPostGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['comments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['comments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['comments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['comments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdArtifactsArtifactIdVersionsVersionComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
        >['comments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['comments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['comments']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['comments']['post']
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
    getPostGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsMutationOptions<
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

export function getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdMutationKey() {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}/comments/{commentId}',
    'PUT',
  ] as const
}

export function getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['comments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['comments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['comments']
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
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['comments']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['comments']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .comments(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['comments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['comments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
                >['comments']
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
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['comments']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['comments']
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
    getPutGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdMutationOptions<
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

export function getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdMutationKey() {
  return [
    'groups',
    '/groups/{groupId}/artifacts/{artifactId}/versions/{version}/comments/{commentId}',
    'DELETE',
  ] as const
}

export function getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['comments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['comments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
            >['comments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['comments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['comments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .groups(params)
        .artifacts(params2)
        .versions(params3)
        .comments(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
          >['comments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['artifacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']>['comments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
                >['comments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['comments']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.groups>['artifacts']>['versions']
              >['comments']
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
    getDeleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentIdMutationOptions<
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

export function getIdsContentIdsContentIdQueryKey(
  params: Parameters<typeof client.ids.contentIds>[0],
) {
  return ['ids', '/ids/contentIds/{contentId}', params] as const
}

export function getIdsContentIdsContentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentIds>[0],
  options?: Parameters<ReturnType<typeof client.ids.contentIds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdsContentIdsContentIdQueryKey>
  >({
    queryKey: getIdsContentIdsContentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ids
        .contentIds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdsContentIdsContentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentIds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsContentIdsContentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.contentIds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdsContentIdsContentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdsContentIdsContentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentIds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.contentIds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsContentIdsContentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.contentIds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdsContentIdsContentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getIdsContentHashesContentHashQueryKey(
  params: Parameters<typeof client.ids.contentHashes>[0],
) {
  return ['ids', '/ids/contentHashes/{contentHash}', params] as const
}

export function getIdsContentHashesContentHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentHashes>[0],
  options?: Parameters<ReturnType<typeof client.ids.contentHashes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdsContentHashesContentHashQueryKey>
  >({
    queryKey: getIdsContentHashesContentHashQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ids
        .contentHashes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdsContentHashesContentHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentHashes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsContentHashesContentHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.contentHashes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdsContentHashesContentHashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdsContentHashesContentHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ids.contentHashes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ids.contentHashes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdsContentHashesContentHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ids.contentHashes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdsContentHashesContentHashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
