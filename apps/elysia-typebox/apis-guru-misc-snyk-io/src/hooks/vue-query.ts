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

export function getGroupKey() {
  return ['group'] as const
}

export function getMonitorKey() {
  return ['monitor'] as const
}

export function getOrgKey() {
  return ['org'] as const
}

export function getOrgsKey() {
  return ['orgs'] as const
}

export function getReportingKey() {
  return ['reporting'] as const
}

export function getTestKey() {
  return ['test'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getPostGroupGroupIdAuditMutationKey() {
  return ['group', '/group/{groupId}/audit', 'POST'] as const
}

export function getPostGroupGroupIdAuditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['audit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group>['audit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.group>['audit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.group>['audit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupGroupIdAuditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group(toValue(params)).audit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupGroupIdAudit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['audit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['audit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.group>['audit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.group>['audit']['post']>[1]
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
  const mutationDefaults = getPostGroupGroupIdAuditMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupGroupIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
) {
  return ['group', '/group/{groupId}/members', toValue(params)] as const
}

export function getGroupGroupIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: Parameters<ReturnType<typeof client.group>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupGroupIdMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .group(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupGroupIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.group>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupGroupIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.group>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupGroupIdMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .group(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGroupGroupIdOrgOrgIdMembersMutationKey() {
  return ['group', '/group/{groupId}/org/{orgId}/members', 'POST'] as const
}

export function getPostGroupGroupIdOrgOrgIdMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.group>['org']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupGroupIdOrgOrgIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .group(toValue(params))
        .org(toValue(params2))
        .members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupGroupIdOrgOrgIdMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.group>['org']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.group>['org']>['members']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.group>['org']>['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.group>['org']>['members']['post']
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
  const mutationDefaults = getPostGroupGroupIdOrgOrgIdMembersMutationOptions<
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

export function getGroupGroupIdOrgsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: Parameters<ReturnType<typeof client.group>['orgs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['group', '/group/{groupId}/orgs', toValue(params), keyArgs] as const
}

export function getGroupGroupIdOrgsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: Parameters<ReturnType<typeof client.group>['orgs']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupGroupIdOrgsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .group(toValue(params))
        .orgs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupGroupIdOrgs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.group>['orgs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['orgs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['orgs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['orgs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupGroupIdOrgsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.group>['orgs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupGroupIdOrgsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .group(toValue(params))
          .orgs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupGroupIdRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
) {
  return ['group', '/group/{groupId}/roles', toValue(params)] as const
}

export function getGroupGroupIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: Parameters<ReturnType<typeof client.group>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupGroupIdRolesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .group(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupGroupIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.group>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['roles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupGroupIdRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.group>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupGroupIdRolesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .group(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupGroupIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
) {
  return ['group', '/group/{groupId}/settings', toValue(params)] as const
}

export function getGroupGroupIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: Parameters<ReturnType<typeof client.group>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupGroupIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .group(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupGroupIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.group>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupGroupIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.group>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupGroupIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .group(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGroupGroupIdSettingsMutationKey() {
  return ['group', '/group/{groupId}/settings', 'PUT'] as const
}

export function getPutGroupGroupIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.group>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.group>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupGroupIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group(toValue(params)).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupGroupIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.group>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.group>['settings']['put']>[1]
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
  const mutationDefaults = getPutGroupGroupIdSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getGroupGroupIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: Parameters<ReturnType<typeof client.group>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['group', '/group/{groupId}/tags', toValue(params), keyArgs] as const
}

export function getGroupGroupIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: Parameters<ReturnType<typeof client.group>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupGroupIdTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .group(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupGroupIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.group>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupGroupIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.group>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupGroupIdTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .group(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGroupGroupIdTagsDeleteMutationKey() {
  return ['group', '/group/{groupId}/tags/delete', 'POST'] as const
}

export function getPostGroupGroupIdTagsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['tags']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group>['tags']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.group>['tags']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.group>['tags']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupGroupIdTagsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group(toValue(params)).tags.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupGroupIdTagsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['tags']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.group>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group>['tags']['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.group>['tags']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.group>['tags']['delete']['post']>[1]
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
  const mutationDefaults = getPostGroupGroupIdTagsDeleteMutationOptions<TError, TOnMutateResult>(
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

export function getPostMonitorDepGraphMutationKey() {
  return ['monitor', '/monitor/dep-graph', 'POST'] as const
}

export function getPostMonitorDepGraphMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.monitor)['dep-graph']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.monitor)['dep-graph']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.monitor)['dep-graph']['post']>[0]
      options?: Parameters<(typeof client.monitor)['dep-graph']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitorDepGraphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitor['dep-graph'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitorDepGraph<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.monitor)['dep-graph']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.monitor)['dep-graph']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.monitor)['dep-graph']['post']>[0]
            options?: Parameters<(typeof client.monitor)['dep-graph']['post']>[1]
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
  const mutationDefaults = getPostMonitorDepGraphMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrgMutationKey() {
  return ['org', '/org', 'POST'] as const
}

export function getPostOrgMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.org.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.org.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.org.post>[0]
      options?: Parameters<typeof client.org.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrg<
  TError = Exclude<Awaited<ReturnType<typeof client.org.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.org.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.org.post>[0]
            options?: Parameters<typeof client.org.post>[1]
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
  const mutationDefaults = getPostOrgMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrgOrgIdMutationKey() {
  return ['org', '/org/{orgId}', 'DELETE'] as const
}

export function getDeleteOrgOrgIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.org>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.org>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgOrgIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgOrgId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.org>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.org>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.org>['delete']>[1]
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
  const mutationDefaults = getDeleteOrgOrgIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrgOrgIdAuditMutationKey() {
  return ['org', '/org/{orgId}/audit', 'POST'] as const
}

export function getPostOrgOrgIdAuditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['audit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['audit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['audit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org>['audit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdAuditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).audit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdAudit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['audit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['audit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['audit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['audit']['post']>[1]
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
  const mutationDefaults = getPostOrgOrgIdAuditMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrgOrgIdDependenciesMutationKey() {
  return ['org', '/org/{orgId}/dependencies', 'POST'] as const
}

export function getPostOrgOrgIdDependenciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['dependencies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['dependencies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['dependencies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org>['dependencies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdDependenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).dependencies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdDependencies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['dependencies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['dependencies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['dependencies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['dependencies']['post']>[1]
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
  const mutationDefaults = getPostOrgOrgIdDependenciesMutationOptions<TError, TOnMutateResult>(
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

export function getOrgOrgIdEntitlementEntitlementKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['entitlement']>[0]>,
) {
  return [
    'org',
    '/org/{orgId}/entitlement/{entitlementKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrgOrgIdEntitlementEntitlementKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['entitlement']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdEntitlementEntitlementKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .entitlement(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdEntitlementEntitlementKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['entitlement']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdEntitlementEntitlementKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['entitlement']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdEntitlementEntitlementKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .entitlement(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrgOrgIdEntitlementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
) {
  return ['org', '/org/{orgId}/entitlements', toValue(params)] as const
}

export function getOrgOrgIdEntitlementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: Parameters<ReturnType<typeof client.org>['entitlements']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdEntitlementsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .entitlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdEntitlements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org>['entitlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['entitlements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['entitlements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdEntitlementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org>['entitlements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdEntitlementsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .entitlements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrgOrgIdIntegrationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
) {
  return ['org', '/org/{orgId}/integrations', toValue(params)] as const
}

export function getOrgOrgIdIntegrationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: Parameters<ReturnType<typeof client.org>['integrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdIntegrationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdIntegrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdIntegrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org>['integrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdIntegrationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .integrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrgOrgIdIntegrationsMutationKey() {
  return ['org', '/org/{orgId}/integrations', 'POST'] as const
}

export function getPostOrgOrgIdIntegrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['integrations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org>['integrations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['integrations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['integrations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['integrations']['post']>[1]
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
  const mutationDefaults = getPostOrgOrgIdIntegrationsMutationOptions<TError, TOnMutateResult>(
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

export function getPutOrgOrgIdIntegrationsIntegrationIdMutationKey() {
  return ['org', '/org/{orgId}/integrations/{integrationId}', 'PUT'] as const
}

export function getPutOrgOrgIdIntegrationsIntegrationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgOrgIdIntegrationsIntegrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgOrgIdIntegrationsIntegrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['put']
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
  const mutationDefaults = getPutOrgOrgIdIntegrationsIntegrationIdMutationOptions<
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

export function getDeleteOrgOrgIdIntegrationsIntegrationIdAuthenticationMutationKey() {
  return ['org', '/org/{orgId}/integrations/{integrationId}/authentication', 'DELETE'] as const
}

export function getDeleteOrgOrgIdIntegrationsIntegrationIdAuthenticationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgOrgIdIntegrationsIntegrationIdAuthenticationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations(toValue(params2))
        .authentication.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgOrgIdIntegrationsIntegrationIdAuthentication<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.org>['integrations']
                >['authentication']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['authentication']['delete']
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
  const mutationDefaults = getDeleteOrgOrgIdIntegrationsIntegrationIdAuthenticationMutationOptions<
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

export function getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionTokenMutationKey() {
  return [
    'org',
    '/org/{orgId}/integrations/{integrationId}/authentication/provision-token',
    'POST',
  ] as const
}

export function getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.org>['integrations']
        >['authentication']['provision-token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.org>['integrations']
          >['authentication']['provision-token']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.org>['integrations']
        >['authentication']['provision-token']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.org>['integrations']
        >['authentication']['provision-token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations(toValue(params2))
        .authentication['provision-token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.org>['integrations']
        >['authentication']['provision-token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.org>['integrations']
                >['authentication']['provision-token']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.org>['integrations']
              >['authentication']['provision-token']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.org>['integrations']
              >['authentication']['provision-token']['post']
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
    getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionTokenMutationOptions<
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

export function getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchTokenMutationKey() {
  return [
    'org',
    '/org/{orgId}/integrations/{integrationId}/authentication/switch-token',
    'POST',
  ] as const
}

export function getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.org>['integrations']
        >['authentication']['switch-token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.org>['integrations']
          >['authentication']['switch-token']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.org>['integrations']
        >['authentication']['switch-token']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.org>['integrations']
        >['authentication']['switch-token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations(toValue(params2))
        .authentication['switch-token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.org>['integrations']
        >['authentication']['switch-token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.org>['integrations']
                >['authentication']['switch-token']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.org>['integrations']
              >['authentication']['switch-token']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.org>['integrations']
              >['authentication']['switch-token']['post']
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
    getPostOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchTokenMutationOptions<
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

export function getPostOrgOrgIdIntegrationsIntegrationIdCloneMutationKey() {
  return ['org', '/org/{orgId}/integrations/{integrationId}/clone', 'POST'] as const
}

export function getPostOrgOrgIdIntegrationsIntegrationIdCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdIntegrationsIntegrationIdCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations(toValue(params2))
        .clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdIntegrationsIntegrationIdClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['clone']['post']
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
  const mutationDefaults = getPostOrgOrgIdIntegrationsIntegrationIdCloneMutationOptions<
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

export function getPostOrgOrgIdIntegrationsIntegrationIdImportMutationKey() {
  return ['org', '/org/{orgId}/integrations/{integrationId}/import', 'POST'] as const
}

export function getPostOrgOrgIdIntegrationsIntegrationIdImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdIntegrationsIntegrationIdImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations(toValue(params2))
        .import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdIntegrationsIntegrationIdImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['import']['post']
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
  const mutationDefaults = getPostOrgOrgIdIntegrationsIntegrationIdImportMutationOptions<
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

export function getOrgOrgIdIntegrationsIntegrationIdImportJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>[0]
  >,
) {
  return [
    'org',
    '/org/{orgId}/integrations/{integrationId}/import/{jobId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOrgOrgIdIntegrationsIntegrationIdImportJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrgOrgIdIntegrationsIntegrationIdImportJobIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations(toValue(params2))
        .import(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdIntegrationsIntegrationIdImportJobId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.org>['integrations']>['import']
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
                  ReturnType<ReturnType<typeof client.org>['integrations']>['import']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdIntegrationsIntegrationIdImportJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['import']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrgOrgIdIntegrationsIntegrationIdImportJobIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .integrations(toValue(params2))
          .import(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrgOrgIdIntegrationsIntegrationIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
) {
  return [
    'org',
    '/org/{orgId}/integrations/{integrationId}/settings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrgOrgIdIntegrationsIntegrationIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdIntegrationsIntegrationIdSettingsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations(toValue(params2))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdIntegrationsIntegrationIdSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdIntegrationsIntegrationIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrgOrgIdIntegrationsIntegrationIdSettingsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .integrations(toValue(params2))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrgOrgIdIntegrationsIntegrationIdSettingsMutationKey() {
  return ['org', '/org/{orgId}/integrations/{integrationId}/settings', 'PUT'] as const
}

export function getPutOrgOrgIdIntegrationsIntegrationIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgOrgIdIntegrationsIntegrationIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations(toValue(params2))
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgOrgIdIntegrationsIntegrationIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['integrations']>['settings']['put']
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
  const mutationDefaults = getPutOrgOrgIdIntegrationsIntegrationIdSettingsMutationOptions<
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

export function getOrgOrgIdIntegrationsTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
) {
  return ['org', '/org/{orgId}/integrations/{type}', toValue(params), toValue(params2)] as const
}

export function getOrgOrgIdIntegrationsTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdIntegrationsTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .integrations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdIntegrationsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['integrations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdIntegrationsTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['integrations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdIntegrationsTypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .integrations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrgOrgIdInviteMutationKey() {
  return ['org', '/org/{orgId}/invite', 'POST'] as const
}

export function getPostOrgOrgIdInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['invite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org>['invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['invite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['invite']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['invite']['post']>[1]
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
  const mutationDefaults = getPostOrgOrgIdInviteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrgOrgIdLicensesMutationKey() {
  return ['org', '/org/{orgId}/licenses', 'POST'] as const
}

export function getPostOrgOrgIdLicensesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['licenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['licenses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['licenses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org>['licenses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['licenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['licenses']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['licenses']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['licenses']['post']>[1]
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
  const mutationDefaults = getPostOrgOrgIdLicensesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgOrgIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: Parameters<ReturnType<typeof client.org>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['org', '/org/{orgId}/members', toValue(params), keyArgs] as const
}

export function getOrgOrgIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: Parameters<ReturnType<typeof client.org>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrgOrgIdMembersUpdateUserIdMutationKey() {
  return ['org', '/org/{orgId}/members/update/{userId}', 'PUT'] as const
}

export function getPutOrgOrgIdMembersUpdateUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['members']['update']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgOrgIdMembersUpdateUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .members.update(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgOrgIdMembersUpdateUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['members']['update']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['members']['update']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['members']['update']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['members']['update']>['put']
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
  const mutationDefaults = getPutOrgOrgIdMembersUpdateUserIdMutationOptions<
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

export function getPutOrgOrgIdMembersUserIdMutationKey() {
  return ['org', '/org/{orgId}/members/{userId}', 'PUT'] as const
}

export function getPutOrgOrgIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgOrgIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .members(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgOrgIdMembersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['put']>[1]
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
  const mutationDefaults = getPutOrgOrgIdMembersUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOrgOrgIdMembersUserIdMutationKey() {
  return ['org', '/org/{orgId}/members/{userId}', 'DELETE'] as const
}

export function getDeleteOrgOrgIdMembersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgOrgIdMembersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgOrgIdMembersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['members']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.org>['members']>['delete']>[1]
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
  const mutationDefaults = getDeleteOrgOrgIdMembersUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getOrgOrgIdNotificationSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
) {
  return ['org', '/org/{orgId}/notification-settings', toValue(params)] as const
}

export function getOrgOrgIdNotificationSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: Parameters<ReturnType<typeof client.org>['notification-settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdNotificationSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        ['notification-settings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdNotificationSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdNotificationSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org>['notification-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdNotificationSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          ['notification-settings'].get({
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

export function getPutOrgOrgIdNotificationSettingsMutationKey() {
  return ['org', '/org/{orgId}/notification-settings', 'PUT'] as const
}

export function getPutOrgOrgIdNotificationSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['notification-settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.org>['notification-settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgOrgIdNotificationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        ['notification-settings'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgOrgIdNotificationSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['notification-settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['notification-settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.org>['notification-settings']['put']>[1]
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
  const mutationDefaults = getPutOrgOrgIdNotificationSettingsMutationOptions<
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

export function getOrgOrgIdProjectProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return ['org', '/org/{orgId}/project/{projectId}', toValue(params), toValue(params2)] as const
}

export function getOrgOrgIdProjectProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdProjectProjectIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdProjectProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdProjectProjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdProjectProjectIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .project(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrgOrgIdProjectProjectIdMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}', 'PUT'] as const
}

export function getPutOrgOrgIdProjectProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgOrgIdProjectProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgOrgIdProjectProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['put']>[1]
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
  const mutationDefaults = getPutOrgOrgIdProjectProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOrgOrgIdProjectProjectIdMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}', 'DELETE'] as const
}

export function getDeleteOrgOrgIdProjectProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgOrgIdProjectProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgOrgIdProjectProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['delete']>[1]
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
  const mutationDefaults = getDeleteOrgOrgIdProjectProjectIdMutationOptions<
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

export function getPostOrgOrgIdProjectProjectIdActivateMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/activate', 'POST'] as const
}

export function getPostOrgOrgIdProjectProjectIdActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectProjectIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjectProjectIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['activate']['post']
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
  const mutationDefaults = getPostOrgOrgIdProjectProjectIdActivateMutationOptions<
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

export function getPostOrgOrgIdProjectProjectIdAggregatedIssuesMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/aggregated-issues', 'POST'] as const
}

export function getPostOrgOrgIdProjectProjectIdAggregatedIssuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectProjectIdAggregatedIssuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        ['aggregated-issues'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjectProjectIdAggregatedIssues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['aggregated-issues']['post']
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
  const mutationDefaults = getPostOrgOrgIdProjectProjectIdAggregatedIssuesMutationOptions<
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

export function getPostOrgOrgIdProjectProjectIdAttributesMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/attributes', 'POST'] as const
}

export function getPostOrgOrgIdProjectProjectIdAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectProjectIdAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjectProjectIdAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['attributes']['post']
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
  const mutationDefaults = getPostOrgOrgIdProjectProjectIdAttributesMutationOptions<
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

export function getPostOrgOrgIdProjectProjectIdDeactivateMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/deactivate', 'POST'] as const
}

export function getPostOrgOrgIdProjectProjectIdDeactivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectProjectIdDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjectProjectIdDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['deactivate']['post']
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
  const mutationDefaults = getPostOrgOrgIdProjectProjectIdDeactivateMutationOptions<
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

export function getOrgOrgIdProjectProjectIdDepGraphQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return [
    'org',
    '/org/{orgId}/project/{projectId}/dep-graph',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrgOrgIdProjectProjectIdDepGraphQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdProjectProjectIdDepGraphQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        ['dep-graph'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdProjectProjectIdDepGraph<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdProjectProjectIdDepGraphQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['project']>['dep-graph']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdProjectProjectIdDepGraphQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .project(toValue(params2))
          ['dep-graph'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrgOrgIdProjectProjectIdHistoryMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/history', 'POST'] as const
}

export function getPostOrgOrgIdProjectProjectIdHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['history']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectProjectIdHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .history.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjectProjectIdHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['history']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['history']['post']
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
  const mutationDefaults = getPostOrgOrgIdProjectProjectIdHistoryMutationOptions<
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

export function getPostOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssuesMutationKey() {
  return [
    'org',
    '/org/{orgId}/project/{projectId}/history/{snapshotId}/aggregated-issues',
    'POST',
  ] as const
}

export function getPostOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['history']
        >['aggregated-issues']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['history']
          >['aggregated-issues']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['history']
        >['aggregated-issues']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['history']
        >['aggregated-issues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .history(toValue(params3))
        ['aggregated-issues'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['history']
        >['aggregated-issues']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.org>['project']>['history']
                >['aggregated-issues']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['history']
              >['aggregated-issues']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['history']
              >['aggregated-issues']['post']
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
    getPostOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssuesMutationOptions<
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

export function getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
    >['paths']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'org',
    '/org/{orgId}/project/{projectId}/history/{snapshotId}/issue/{issueId}/paths',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
    >['paths']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .history(toValue(params3))
        .issue(toValue(params4))
        .paths.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPaths<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
        >['paths']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
        >['paths']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['history']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.org>['project']>['history']
                  >['issue']
                >['paths']['get']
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
                  ReturnType<
                    ReturnType<ReturnType<typeof client.org>['project']>['history']
                  >['issue']
                >['paths']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['history']>['issue']
      >['paths']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .project(toValue(params2))
          .history(toValue(params3))
          .issue(toValue(params4))
          .paths.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrgOrgIdProjectProjectIdIgnoreIssueIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0]
  >,
) {
  return [
    'org',
    '/org/{orgId}/project/{projectId}/ignore/{issueId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOrgOrgIdProjectProjectIdIgnoreIssueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrgOrgIdProjectProjectIdIgnoreIssueIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .ignore(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdProjectProjectIdIgnoreIssueId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdProjectProjectIdIgnoreIssueIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrgOrgIdProjectProjectIdIgnoreIssueIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .project(toValue(params2))
          .ignore(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrgOrgIdProjectProjectIdIgnoreIssueIdMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/ignore/{issueId}', 'PUT'] as const
}

export function getPutOrgOrgIdProjectProjectIdIgnoreIssueIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgOrgIdProjectProjectIdIgnoreIssueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .ignore(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgOrgIdProjectProjectIdIgnoreIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['put']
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
  const mutationDefaults = getPutOrgOrgIdProjectProjectIdIgnoreIssueIdMutationOptions<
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

export function getPostOrgOrgIdProjectProjectIdIgnoreIssueIdMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/ignore/{issueId}', 'POST'] as const
}

export function getPostOrgOrgIdProjectProjectIdIgnoreIssueIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectProjectIdIgnoreIssueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .ignore(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjectProjectIdIgnoreIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['post']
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
  const mutationDefaults = getPostOrgOrgIdProjectProjectIdIgnoreIssueIdMutationOptions<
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

export function getDeleteOrgOrgIdProjectProjectIdIgnoreIssueIdMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/ignore/{issueId}', 'DELETE'] as const
}

export function getDeleteOrgOrgIdProjectProjectIdIgnoreIssueIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgOrgIdProjectProjectIdIgnoreIssueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .ignore(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgOrgIdProjectProjectIdIgnoreIssueId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignore']>['delete']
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
  const mutationDefaults = getDeleteOrgOrgIdProjectProjectIdIgnoreIssueIdMutationOptions<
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

export function getOrgOrgIdProjectProjectIdIgnoresQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return [
    'org',
    '/org/{orgId}/project/{projectId}/ignores',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrgOrgIdProjectProjectIdIgnoresQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdProjectProjectIdIgnoresQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .ignores.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdProjectProjectIdIgnores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdProjectProjectIdIgnoresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['ignores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdProjectProjectIdIgnoresQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .project(toValue(params2))
          .ignores.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrgOrgIdProjectProjectIdIssueIssueIdJiraIssueMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/issue/{issueId}/jira-issue', 'POST'] as const
}

export function getPostOrgOrgIdProjectProjectIdIssueIssueIdJiraIssueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['issue']
        >['jira-issue']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['issue']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.org>['project']>['issue']
          >['jira-issue']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['issue']
        >['jira-issue']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['issue']
        >['jira-issue']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectProjectIdIssueIssueIdJiraIssueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .issue(toValue(params3))
        ['jira-issue'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['issue']
        >['jira-issue']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['issue']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.org>['project']>['issue']
                >['jira-issue']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['issue']
              >['jira-issue']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['issue']
              >['jira-issue']['post']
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
  const mutationDefaults = getPostOrgOrgIdProjectProjectIdIssueIssueIdJiraIssueMutationOptions<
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

export function getOrgOrgIdProjectProjectIdIssueIssueIdPathsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['issue']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['issue']>['paths']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'org',
    '/org/{orgId}/project/{projectId}/issue/{issueId}/paths',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getOrgOrgIdProjectProjectIdIssueIssueIdPathsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['issue']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['issue']>['paths']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrgOrgIdProjectProjectIdIssueIssueIdPathsQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .issue(toValue(params3))
        .paths.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdProjectProjectIdIssueIssueIdPaths<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['issue']>['paths']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['issue']>['paths']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.org>['project']>['issue']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.org>['project']>['issue']
                >['paths']['get']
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
                  ReturnType<ReturnType<typeof client.org>['project']>['issue']
                >['paths']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdProjectProjectIdIssueIssueIdPathsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['issue']>['paths']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrgOrgIdProjectProjectIdIssueIssueIdPathsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .project(toValue(params2))
          .issue(toValue(params3))
          .paths.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrgOrgIdProjectProjectIdJiraIssuesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return [
    'org',
    '/org/{orgId}/project/{projectId}/jira-issues',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrgOrgIdProjectProjectIdJiraIssuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdProjectProjectIdJiraIssuesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        ['jira-issues'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdProjectProjectIdJiraIssues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdProjectProjectIdJiraIssuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['project']>['jira-issues']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdProjectProjectIdJiraIssuesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .project(toValue(params2))
          ['jira-issues'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrgOrgIdProjectProjectIdMoveMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/move', 'PUT'] as const
}

export function getPutOrgOrgIdProjectProjectIdMoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgOrgIdProjectProjectIdMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .move.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgOrgIdProjectProjectIdMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['move']['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['move']['put']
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
  const mutationDefaults = getPutOrgOrgIdProjectProjectIdMoveMutationOptions<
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

export function getOrgOrgIdProjectProjectIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return [
    'org',
    '/org/{orgId}/project/{projectId}/settings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrgOrgIdProjectProjectIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdProjectProjectIdSettingsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdProjectProjectIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdProjectProjectIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdProjectProjectIdSettingsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .project(toValue(params2))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrgOrgIdProjectProjectIdSettingsMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/settings', 'PUT'] as const
}

export function getPutOrgOrgIdProjectProjectIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgOrgIdProjectProjectIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgOrgIdProjectProjectIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['settings']['put']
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
  const mutationDefaults = getPutOrgOrgIdProjectProjectIdSettingsMutationOptions<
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

export function getDeleteOrgOrgIdProjectProjectIdSettingsMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/settings', 'DELETE'] as const
}

export function getDeleteOrgOrgIdProjectProjectIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgOrgIdProjectProjectIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .settings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgOrgIdProjectProjectIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['settings']['delete']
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
  const mutationDefaults = getDeleteOrgOrgIdProjectProjectIdSettingsMutationOptions<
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

export function getPostOrgOrgIdProjectProjectIdTagsMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/tags', 'POST'] as const
}

export function getPostOrgOrgIdProjectProjectIdTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectProjectIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjectProjectIdTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['tags']['post']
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
  const mutationDefaults = getPostOrgOrgIdProjectProjectIdTagsMutationOptions<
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

export function getPostOrgOrgIdProjectProjectIdTagsRemoveMutationKey() {
  return ['org', '/org/{orgId}/project/{projectId}/tags/remove', 'POST'] as const
}

export function getPostOrgOrgIdProjectProjectIdTagsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectProjectIdTagsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        .tags.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjectProjectIdTagsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['tags']['remove']['post']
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
  const mutationDefaults = getPostOrgOrgIdProjectProjectIdTagsRemoveMutationOptions<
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

export function getPostOrgOrgIdProjectsMutationKey() {
  return ['org', '/org/{orgId}/projects', 'POST'] as const
}

export function getPostOrgOrgIdProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['projects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['projects']['post']>[1]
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
  const mutationDefaults = getPostOrgOrgIdProjectsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgOrgIdProvisionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
) {
  return ['org', '/org/{orgId}/provision', toValue(params)] as const
}

export function getOrgOrgIdProvisionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: Parameters<ReturnType<typeof client.org>['provision']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdProvisionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .provision.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdProvision<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org>['provision']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['provision']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['provision']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['provision']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdProvisionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org>['provision']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdProvisionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .provision.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrgOrgIdProvisionMutationKey() {
  return ['org', '/org/{orgId}/provision', 'POST'] as const
}

export function getPostOrgOrgIdProvisionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['provision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['provision']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['provision']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org>['provision']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdProvisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).provision.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['provision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['provision']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['provision']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['provision']['post']>[1]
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
  const mutationDefaults = getPostOrgOrgIdProvisionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrgOrgIdProvisionMutationKey() {
  return ['org', '/org/{orgId}/provision', 'DELETE'] as const
}

export function getDeleteOrgOrgIdProvisionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['provision']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['provision']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org>['provision']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.org>['provision']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgOrgIdProvisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).provision.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgOrgIdProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['provision']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['provision']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.org>['provision']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.org>['provision']['delete']>[1]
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
  const mutationDefaults = getDeleteOrgOrgIdProvisionMutationOptions<TError, TOnMutateResult>(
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

export function getOrgOrgIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
) {
  return ['org', '/org/{orgId}/settings', toValue(params)] as const
}

export function getOrgOrgIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: Parameters<ReturnType<typeof client.org>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrgOrgIdSettingsMutationKey() {
  return ['org', '/org/{orgId}/settings', 'PUT'] as const
}

export function getPutOrgOrgIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.org>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrgOrgIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrgOrgIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.org>['settings']['put']>[1]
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
  const mutationDefaults = getPutOrgOrgIdSettingsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgOrgIdWebhooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
) {
  return ['org', '/org/{orgId}/webhooks', toValue(params)] as const
}

export function getOrgOrgIdWebhooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: Parameters<ReturnType<typeof client.org>['webhooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdWebhooksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdWebhooksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .webhooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrgOrgIdWebhooksMutationKey() {
  return ['org', '/org/{orgId}/webhooks', 'POST'] as const
}

export function getPostOrgOrgIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.org>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.org(toValue(params)).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['webhooks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.org>['webhooks']['post']>[1]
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
  const mutationDefaults = getPostOrgOrgIdWebhooksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgOrgIdWebhooksWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['webhooks']>[0]>,
) {
  return ['org', '/org/{orgId}/webhooks/{webhookId}', toValue(params), toValue(params2)] as const
}

export function getOrgOrgIdWebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['webhooks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIdWebhooksWebhookIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .webhooks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIdWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['webhooks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIdWebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIdWebhooksWebhookIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .webhooks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOrgOrgIdWebhooksWebhookIdMutationKey() {
  return ['org', '/org/{orgId}/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteOrgOrgIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['webhooks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgOrgIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .webhooks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgOrgIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['delete']>[1]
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
  const mutationDefaults = getDeleteOrgOrgIdWebhooksWebhookIdMutationOptions<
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

export function getPostOrgOrgIdWebhooksWebhookIdPingMutationKey() {
  return ['org', '/org/{orgId}/webhooks/{webhookId}/ping', 'POST'] as const
}

export function getPostOrgOrgIdWebhooksWebhookIdPingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['webhooks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgOrgIdWebhooksWebhookIdPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .webhooks(toValue(params2))
        .ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgOrgIdWebhooksWebhookIdPing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['webhooks']>['ping']['post']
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
  const mutationDefaults = getPostOrgOrgIdWebhooksWebhookIdPingMutationOptions<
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

export function getOrgsQueryKey() {
  return ['orgs', '/orgs'] as const
}

export function getOrgsQueryOptions(options?: Parameters<typeof client.orgs.get>[0]) {
  return {
    queryKey: getOrgsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.orgs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrgs<
  TData = Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
          ReturnType<typeof getOrgsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orgs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrgsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.orgs.get({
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

export function getPostReportingCountsIssuesMutationKey() {
  return ['reporting', '/reporting/counts/issues', 'POST'] as const
}

export function getPostReportingCountsIssuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.counts.issues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.reporting.counts.issues.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.reporting.counts.issues.post>[0]
      options: Parameters<typeof client.reporting.counts.issues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingCountsIssuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.counts.issues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingCountsIssues<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.counts.issues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reporting.counts.issues.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reporting.counts.issues.post>[0]
            options: Parameters<typeof client.reporting.counts.issues.post>[1]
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
  const mutationDefaults = getPostReportingCountsIssuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportingCountsIssuesLatestMutationKey() {
  return ['reporting', '/reporting/counts/issues/latest', 'POST'] as const
}

export function getPostReportingCountsIssuesLatestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.counts.issues.latest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.reporting.counts.issues.latest.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.reporting.counts.issues.latest.post>[0]
      options?: Parameters<typeof client.reporting.counts.issues.latest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingCountsIssuesLatestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.counts.issues.latest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingCountsIssuesLatest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.counts.issues.latest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reporting.counts.issues.latest.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reporting.counts.issues.latest.post>[0]
            options?: Parameters<typeof client.reporting.counts.issues.latest.post>[1]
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
  const mutationDefaults = getPostReportingCountsIssuesLatestMutationOptions<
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

export function getPostReportingCountsProjectsMutationKey() {
  return ['reporting', '/reporting/counts/projects', 'POST'] as const
}

export function getPostReportingCountsProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.counts.projects.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.reporting.counts.projects.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.reporting.counts.projects.post>[0]
      options: Parameters<typeof client.reporting.counts.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingCountsProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.counts.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingCountsProjects<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.counts.projects.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reporting.counts.projects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reporting.counts.projects.post>[0]
            options: Parameters<typeof client.reporting.counts.projects.post>[1]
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
  const mutationDefaults = getPostReportingCountsProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportingCountsProjectsLatestMutationKey() {
  return ['reporting', '/reporting/counts/projects/latest', 'POST'] as const
}

export function getPostReportingCountsProjectsLatestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.counts.projects.latest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.reporting.counts.projects.latest.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.reporting.counts.projects.latest.post>[0]
      options?: Parameters<typeof client.reporting.counts.projects.latest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingCountsProjectsLatestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.counts.projects.latest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingCountsProjectsLatest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.reporting.counts.projects.latest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reporting.counts.projects.latest.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reporting.counts.projects.latest.post>[0]
            options?: Parameters<typeof client.reporting.counts.projects.latest.post>[1]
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
  const mutationDefaults = getPostReportingCountsProjectsLatestMutationOptions<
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

export function getPostReportingCountsTestsMutationKey() {
  return ['reporting', '/reporting/counts/tests', 'POST'] as const
}

export function getPostReportingCountsTestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.counts.tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.reporting.counts.tests.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.reporting.counts.tests.post>[0]
      options: Parameters<typeof client.reporting.counts.tests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingCountsTestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.counts.tests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingCountsTests<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.counts.tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reporting.counts.tests.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reporting.counts.tests.post>[0]
            options: Parameters<typeof client.reporting.counts.tests.post>[1]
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
  const mutationDefaults = getPostReportingCountsTestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportingIssuesIndexMutationKey() {
  return ['reporting', '/reporting/issues/', 'POST'] as const
}

export function getPostReportingIssuesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.issues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reporting.issues.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reporting.issues.post>[0]
      options: Parameters<typeof client.reporting.issues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingIssuesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.issues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingIssuesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.issues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reporting.issues.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reporting.issues.post>[0]
            options: Parameters<typeof client.reporting.issues.post>[1]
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
  const mutationDefaults = getPostReportingIssuesIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportingIssuesLatestMutationKey() {
  return ['reporting', '/reporting/issues/latest', 'POST'] as const
}

export function getPostReportingIssuesLatestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.issues.latest.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.reporting.issues.latest.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.reporting.issues.latest.post>[0]
      options?: Parameters<typeof client.reporting.issues.latest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportingIssuesLatestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reporting.issues.latest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportingIssuesLatest<
  TError = Exclude<Awaited<ReturnType<typeof client.reporting.issues.latest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reporting.issues.latest.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reporting.issues.latest.post>[0]
            options?: Parameters<typeof client.reporting.issues.latest.post>[1]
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
  const mutationDefaults = getPostReportingIssuesLatestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestComposerMutationKey() {
  return ['test', '/test/composer', 'POST'] as const
}

export function getPostTestComposerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.composer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.composer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.test.composer.post>[0]
      options?: Parameters<typeof client.test.composer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestComposerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.composer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestComposer<
  TError = Exclude<Awaited<ReturnType<typeof client.test.composer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.test.composer.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.test.composer.post>[0]
            options?: Parameters<typeof client.test.composer.post>[1]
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
  const mutationDefaults = getPostTestComposerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestDepGraphMutationKey() {
  return ['test', '/test/dep-graph', 'POST'] as const
}

export function getPostTestDepGraphMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.test)['dep-graph']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.test)['dep-graph']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.test)['dep-graph']['post']>[0]
      options?: Parameters<(typeof client.test)['dep-graph']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestDepGraphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test['dep-graph'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestDepGraph<
  TError = Exclude<Awaited<ReturnType<(typeof client.test)['dep-graph']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.test)['dep-graph']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.test)['dep-graph']['post']>[0]
            options?: Parameters<(typeof client.test)['dep-graph']['post']>[1]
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
  const mutationDefaults = getPostTestDepGraphMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestGolangdepMutationKey() {
  return ['test', '/test/golangdep', 'POST'] as const
}

export function getPostTestGolangdepMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.golangdep.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.golangdep.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.test.golangdep.post>[0]
      options?: Parameters<typeof client.test.golangdep.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestGolangdepMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.golangdep.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestGolangdep<
  TError = Exclude<Awaited<ReturnType<typeof client.test.golangdep.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.test.golangdep.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.test.golangdep.post>[0]
            options?: Parameters<typeof client.test.golangdep.post>[1]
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
  const mutationDefaults = getPostTestGolangdepMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestGovendorMutationKey() {
  return ['test', '/test/govendor', 'POST'] as const
}

export function getPostTestGovendorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.govendor.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.govendor.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.test.govendor.post>[0]
      options?: Parameters<typeof client.test.govendor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestGovendorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.govendor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestGovendor<
  TError = Exclude<Awaited<ReturnType<typeof client.test.govendor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.test.govendor.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.test.govendor.post>[0]
            options?: Parameters<typeof client.test.govendor.post>[1]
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
  const mutationDefaults = getPostTestGovendorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestGradleMutationKey() {
  return ['test', '/test/gradle', 'POST'] as const
}

export function getPostTestGradleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.gradle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.gradle.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.test.gradle.post>[0]
      options?: Parameters<typeof client.test.gradle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestGradleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.gradle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestGradle<
  TError = Exclude<Awaited<ReturnType<typeof client.test.gradle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.test.gradle.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.test.gradle.post>[0]
            options?: Parameters<typeof client.test.gradle.post>[1]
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
  const mutationDefaults = getPostTestGradleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTestGradleGroupNameVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.test.gradle>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.gradle>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.test.gradle>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'test',
    '/test/gradle/{group}/{name}/{version}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getTestGradleGroupNameVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.test.gradle>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.gradle>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.test.gradle>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTestGradleGroupNameVersionQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.test
        .gradle(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestGradleGroupNameVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.test.gradle>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.gradle>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.test.gradle>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTestGradleGroupNameVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.gradle>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTestGradleGroupNameVersionQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.test
          .gradle(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTestMavenMutationKey() {
  return ['test', '/test/maven', 'POST'] as const
}

export function getPostTestMavenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.maven.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.maven.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.test.maven.post>[0]
      options?: Parameters<typeof client.test.maven.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestMavenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.maven.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestMaven<
  TError = Exclude<Awaited<ReturnType<typeof client.test.maven.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.test.maven.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.test.maven.post>[0]
            options?: Parameters<typeof client.test.maven.post>[1]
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
  const mutationDefaults = getPostTestMavenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTestMavenGroupIdArtifactIdVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.test.maven>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.maven>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.test.maven>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'test',
    '/test/maven/{groupId}/{artifactId}/{version}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getTestMavenGroupIdArtifactIdVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.test.maven>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.maven>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.test.maven>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTestMavenGroupIdArtifactIdVersionQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.test
        .maven(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestMavenGroupIdArtifactIdVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.test.maven>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.maven>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.test.maven>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTestMavenGroupIdArtifactIdVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.maven>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTestMavenGroupIdArtifactIdVersionQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.test
          .maven(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTestNpmMutationKey() {
  return ['test', '/test/npm', 'POST'] as const
}

export function getPostTestNpmMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.npm.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.npm.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.test.npm.post>[0]
      options?: Parameters<typeof client.test.npm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestNpmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.npm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestNpm<
  TError = Exclude<Awaited<ReturnType<typeof client.test.npm.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.test.npm.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.test.npm.post>[0]
            options?: Parameters<typeof client.test.npm.post>[1]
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
  const mutationDefaults = getPostTestNpmMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTestNpmPackageNameVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.test.npm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.npm>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.test.npm>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'test',
    '/test/npm/{packageName}/{version}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTestNpmPackageNameVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.test.npm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.npm>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.test.npm>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestNpmPackageNameVersionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.test
        .npm(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestNpmPackageNameVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.npm>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.npm>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.test.npm>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.npm>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.npm>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.npm>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestNpmPackageNameVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.test.npm>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTestNpmPackageNameVersionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.test
          .npm(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTestPipMutationKey() {
  return ['test', '/test/pip', 'POST'] as const
}

export function getPostTestPipMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.pip.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.pip.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.test.pip.post>[0]
      options?: Parameters<typeof client.test.pip.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestPipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.pip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestPip<
  TError = Exclude<Awaited<ReturnType<typeof client.test.pip.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.test.pip.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.test.pip.post>[0]
            options?: Parameters<typeof client.test.pip.post>[1]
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
  const mutationDefaults = getPostTestPipMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTestPipPackageNameVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.test.pip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.pip>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.test.pip>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'test',
    '/test/pip/{packageName}/{version}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTestPipPackageNameVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.test.pip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.pip>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.test.pip>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestPipPackageNameVersionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.test
        .pip(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestPipPackageNameVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.pip>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.pip>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.test.pip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.pip>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.pip>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.pip>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestPipPackageNameVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.test.pip>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTestPipPackageNameVersionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.test
          .pip(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTestRubygemsMutationKey() {
  return ['test', '/test/rubygems', 'POST'] as const
}

export function getPostTestRubygemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.rubygems.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.rubygems.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.test.rubygems.post>[0]
      options?: Parameters<typeof client.test.rubygems.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestRubygemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.rubygems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestRubygems<
  TError = Exclude<Awaited<ReturnType<typeof client.test.rubygems.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.test.rubygems.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.test.rubygems.post>[0]
            options?: Parameters<typeof client.test.rubygems.post>[1]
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
  const mutationDefaults = getPostTestRubygemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTestRubygemsGemNameVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.test.rubygems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.rubygems>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'test',
    '/test/rubygems/{gemName}/{version}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTestRubygemsGemNameVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.test.rubygems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.rubygems>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTestRubygemsGemNameVersionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.test
        .rubygems(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestRubygemsGemNameVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.test.rubygems>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.rubygems>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestRubygemsGemNameVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.test.rubygems>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTestRubygemsGemNameVersionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.test
          .rubygems(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTestSbtMutationKey() {
  return ['test', '/test/sbt', 'POST'] as const
}

export function getPostTestSbtMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.sbt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.sbt.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.test.sbt.post>[0]
      options?: Parameters<typeof client.test.sbt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestSbtMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.sbt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestSbt<
  TError = Exclude<Awaited<ReturnType<typeof client.test.sbt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.test.sbt.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.test.sbt.post>[0]
            options?: Parameters<typeof client.test.sbt.post>[1]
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
  const mutationDefaults = getPostTestSbtMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTestSbtGroupIdArtifactIdVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.test.sbt>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.sbt>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.test.sbt>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'test',
    '/test/sbt/{groupId}/{artifactId}/{version}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getTestSbtGroupIdArtifactIdVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.test.sbt>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.sbt>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.test.sbt>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTestSbtGroupIdArtifactIdVersionQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.test
        .sbt(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTestSbtGroupIdArtifactIdVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.test.sbt>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.test.sbt>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.test.sbt>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTestSbtGroupIdArtifactIdVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.test.sbt>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTestSbtGroupIdArtifactIdVersionQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.test
          .sbt(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTestYarnMutationKey() {
  return ['test', '/test/yarn', 'POST'] as const
}

export function getPostTestYarnMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.test.yarn.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.test.yarn.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.test.yarn.post>[0]
      options?: Parameters<typeof client.test.yarn.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestYarnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test.yarn.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestYarn<
  TError = Exclude<Awaited<ReturnType<typeof client.test.yarn.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.test.yarn.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.test.yarn.post>[0]
            options?: Parameters<typeof client.test.yarn.post>[1]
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
  const mutationDefaults = getPostTestYarnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserMeQueryKey() {
  return ['user', '/user/me'] as const
}

export function getUserMeQueryOptions(options?: Parameters<typeof client.user.me.get>[0]) {
  return {
    queryKey: getUserMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserMe<
  TData = Extract<Awaited<ReturnType<typeof client.user.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.user.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.user.me.get>>, { error: null }>['data'],
          ReturnType<typeof getUserMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.me.get({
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

export function getUserMeNotificationSettingsOrgOrgIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.user.me)['notification-settings']['org']>[0]>,
) {
  return ['user', '/user/me/notification-settings/org/{orgId}', toValue(params)] as const
}

export function getUserMeNotificationSettingsOrgOrgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.user.me)['notification-settings']['org']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserMeNotificationSettingsOrgOrgIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.me['notification-settings']
        .org(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserMeNotificationSettingsOrgOrgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.user.me)['notification-settings']['org']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserMeNotificationSettingsOrgOrgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.user.me)['notification-settings']['org']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserMeNotificationSettingsOrgOrgIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.me['notification-settings']
          .org(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserMeNotificationSettingsOrgOrgIdMutationKey() {
  return ['user', '/user/me/notification-settings/org/{orgId}', 'PUT'] as const
}

export function getPutUserMeNotificationSettingsOrgOrgIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.user.me)['notification-settings']['org']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserMeNotificationSettingsOrgOrgIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.me['notification-settings']
        .org(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserMeNotificationSettingsOrgOrgId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.user.me)['notification-settings']['org']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.user.me)['notification-settings']['org']>['put']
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
  const mutationDefaults = getPutUserMeNotificationSettingsOrgOrgIdMutationOptions<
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

export function getUserMeNotificationSettingsOrgOrgIdProjectProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.user.me)['notification-settings']['org']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']>[0]
  >,
) {
  return [
    'user',
    '/user/me/notification-settings/org/{orgId}/project/{projectId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserMeNotificationSettingsOrgOrgIdProjectProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.user.me)['notification-settings']['org']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUserMeNotificationSettingsOrgOrgIdProjectProjectIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user.me['notification-settings']
        .org(toValue(params))
        .project(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserMeNotificationSettingsOrgOrgIdProjectProjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.user.me)['notification-settings']['org']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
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
                  ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserMeNotificationSettingsOrgOrgIdProjectProjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserMeNotificationSettingsOrgOrgIdProjectProjectIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user.me['notification-settings']
          .org(toValue(params))
          .project(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUserMeNotificationSettingsOrgOrgIdProjectProjectIdMutationKey() {
  return ['user', '/user/me/notification-settings/org/{orgId}/project/{projectId}', 'PUT'] as const
}

export function getPutUserMeNotificationSettingsOrgOrgIdProjectProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.user.me)['notification-settings']['org']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserMeNotificationSettingsOrgOrgIdProjectProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.me['notification-settings']
        .org(toValue(params))
        .project(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserMeNotificationSettingsOrgOrgIdProjectProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.user.me)['notification-settings']['org']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.user.me)['notification-settings']['org']>['project']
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
  const mutationDefaults = getPutUserMeNotificationSettingsOrgOrgIdProjectProjectIdMutationOptions<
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

export function getUserUserIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>) {
  return ['user', '/user/{userId}', toValue(params)] as const
}

export function getUserUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
