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

export function getDeleteGroupKey() {
  return ['delete-group'] as const
}

export function getGetAccountSettingsKey() {
  return ['get-account-settings'] as const
}

export function getGetGroupKey() {
  return ['get-group'] as const
}

export function getGetGroupConfigurationKey() {
  return ['get-group-configuration'] as const
}

export function getGetGroupQueryKey() {
  return ['get-group-query'] as const
}

export function getGroupResourcesKey() {
  return ['group-resources'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getGroupsListKey() {
  return ['groups-list'] as const
}

export function getListGroupResourcesKey() {
  return ['list-group-resources'] as const
}

export function getPutGroupConfigurationKey() {
  return ['put-group-configuration'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getUngroupResourcesKey() {
  return ['ungroup-resources'] as const
}

export function getUpdateAccountSettingsKey() {
  return ['update-account-settings'] as const
}

export function getUpdateGroupKey() {
  return ['update-group'] as const
}

export function getUpdateGroupQueryKey() {
  return ['update-group-query'] as const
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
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

export function getPostDeleteGroupMutationKey() {
  return ['delete-group', '/delete-group', 'POST'] as const
}

export function getPostDeleteGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delete-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['delete-group']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['delete-group']['post']>[0]
      options?: Parameters<(typeof client)['delete-group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['delete-group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delete-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['delete-group']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['delete-group']['post']>[0]
            options?: Parameters<(typeof client)['delete-group']['post']>[1]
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
  const mutationDefaults = getPostDeleteGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetAccountSettingsMutationKey() {
  return ['get-account-settings', '/get-account-settings', 'POST'] as const
}

export function getPostGetAccountSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['get-account-settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['get-account-settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['get-account-settings']['post']>[0]
      options?: Parameters<(typeof client)['get-account-settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetAccountSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['get-account-settings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetAccountSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['get-account-settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['get-account-settings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['get-account-settings']['post']>[0]
            options?: Parameters<(typeof client)['get-account-settings']['post']>[1]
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
  const mutationDefaults = getPostGetAccountSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetGroupMutationKey() {
  return ['get-group', '/get-group', 'POST'] as const
}

export function getPostGetGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['get-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['get-group']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['get-group']['post']>[0]
      options?: Parameters<(typeof client)['get-group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['get-group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['get-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['get-group']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['get-group']['post']>[0]
            options?: Parameters<(typeof client)['get-group']['post']>[1]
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
  const mutationDefaults = getPostGetGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetGroupConfigurationMutationKey() {
  return ['get-group-configuration', '/get-group-configuration', 'POST'] as const
}

export function getPostGetGroupConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['get-group-configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['get-group-configuration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['get-group-configuration']['post']>[0]
      options?: Parameters<(typeof client)['get-group-configuration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetGroupConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['get-group-configuration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetGroupConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['get-group-configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['get-group-configuration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['get-group-configuration']['post']>[0]
            options?: Parameters<(typeof client)['get-group-configuration']['post']>[1]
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
  const mutationDefaults = getPostGetGroupConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetGroupQueryMutationKey() {
  return ['get-group-query', '/get-group-query', 'POST'] as const
}

export function getPostGetGroupQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['get-group-query']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['get-group-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['get-group-query']['post']>[0]
      options?: Parameters<(typeof client)['get-group-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetGroupQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['get-group-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetGroupQuery<
  TError = Exclude<Awaited<ReturnType<(typeof client)['get-group-query']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['get-group-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['get-group-query']['post']>[0]
            options?: Parameters<(typeof client)['get-group-query']['post']>[1]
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
  const mutationDefaults = getPostGetGroupQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourcesArnTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.resources>[0]>,
) {
  return ['resources', '/resources/{Arn}/tags', toValue(params)] as const
}

export function getResourcesArnTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.resources>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getResourcesArnTagsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .resources(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useResourcesArnTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.resources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesArnTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getResourcesArnTagsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .resources(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutResourcesArnTagsMutationKey() {
  return ['resources', '/resources/{Arn}/tags', 'PUT'] as const
}

export function getPutResourcesArnTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resources>['tags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.resources>['tags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutResourcesArnTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(toValue(params)).tags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutResourcesArnTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.resources>['tags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['tags']['put']>[1]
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
  const mutationDefaults = getPutResourcesArnTagsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchResourcesArnTagsMutationKey() {
  return ['resources', '/resources/{Arn}/tags', 'PATCH'] as const
}

export function getPatchResourcesArnTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resources>['tags']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.resources>['tags']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchResourcesArnTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(toValue(params)).tags.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchResourcesArnTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.resources>['tags']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.resources>['tags']['patch']>[1]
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
  const mutationDefaults = getPatchResourcesArnTagsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupResourcesMutationKey() {
  return ['group-resources', '/group-resources', 'POST'] as const
}

export function getPostGroupResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['group-resources']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['group-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['group-resources']['post']>[0]
      options?: Parameters<(typeof client)['group-resources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['group-resources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupResources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['group-resources']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['group-resources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['group-resources']['post']>[0]
            options?: Parameters<(typeof client)['group-resources']['post']>[1]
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
  const mutationDefaults = getPostGroupResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListGroupResourcesMutationKey() {
  return ['list-group-resources', '/list-group-resources', 'POST'] as const
}

export function getPostListGroupResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['list-group-resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['list-group-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['list-group-resources']['post']>[0]
      options?: Parameters<(typeof client)['list-group-resources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListGroupResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['list-group-resources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListGroupResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['list-group-resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['list-group-resources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['list-group-resources']['post']>[0]
            options?: Parameters<(typeof client)['list-group-resources']['post']>[1]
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
  const mutationDefaults = getPostListGroupResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupsListMutationKey() {
  return ['groups-list', '/groups-list', 'POST'] as const
}

export function getPostGroupsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups-list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['groups-list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['groups-list']['post']>[0]
      options?: Parameters<(typeof client)['groups-list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['groups-list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups-list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['groups-list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['groups-list']['post']>[0]
            options?: Parameters<(typeof client)['groups-list']['post']>[1]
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
  const mutationDefaults = getPostGroupsListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPutGroupConfigurationMutationKey() {
  return ['put-group-configuration', '/put-group-configuration', 'POST'] as const
}

export function getPostPutGroupConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['put-group-configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['put-group-configuration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['put-group-configuration']['post']>[0]
      options?: Parameters<(typeof client)['put-group-configuration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPutGroupConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['put-group-configuration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPutGroupConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['put-group-configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['put-group-configuration']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['put-group-configuration']['post']>[0]
            options?: Parameters<(typeof client)['put-group-configuration']['post']>[1]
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
  const mutationDefaults = getPostPutGroupConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostResourcesSearchMutationKey() {
  return ['resources', '/resources/search', 'POST'] as const
}

export function getPostResourcesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resources.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resources.search.post>[0]
      options?: Parameters<typeof client.resources.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourcesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourcesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.resources.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.resources.search.post>[0]
            options?: Parameters<typeof client.resources.search.post>[1]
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
  const mutationDefaults = getPostResourcesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUngroupResourcesMutationKey() {
  return ['ungroup-resources', '/ungroup-resources', 'POST'] as const
}

export function getPostUngroupResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ungroup-resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ungroup-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ungroup-resources']['post']>[0]
      options?: Parameters<(typeof client)['ungroup-resources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUngroupResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ungroup-resources'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUngroupResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ungroup-resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['ungroup-resources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['ungroup-resources']['post']>[0]
            options?: Parameters<(typeof client)['ungroup-resources']['post']>[1]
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
  const mutationDefaults = getPostUngroupResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateAccountSettingsMutationKey() {
  return ['update-account-settings', '/update-account-settings', 'POST'] as const
}

export function getPostUpdateAccountSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-account-settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['update-account-settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['update-account-settings']['post']>[0]
      options?: Parameters<(typeof client)['update-account-settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateAccountSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['update-account-settings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateAccountSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-account-settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['update-account-settings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['update-account-settings']['post']>[0]
            options?: Parameters<(typeof client)['update-account-settings']['post']>[1]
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
  const mutationDefaults = getPostUpdateAccountSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateGroupMutationKey() {
  return ['update-group', '/update-group', 'POST'] as const
}

export function getPostUpdateGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['update-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['update-group']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['update-group']['post']>[0]
      options?: Parameters<(typeof client)['update-group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['update-group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['update-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['update-group']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['update-group']['post']>[0]
            options?: Parameters<(typeof client)['update-group']['post']>[1]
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
  const mutationDefaults = getPostUpdateGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateGroupQueryMutationKey() {
  return ['update-group-query', '/update-group-query', 'POST'] as const
}

export function getPostUpdateGroupQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-group-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['update-group-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['update-group-query']['post']>[0]
      options?: Parameters<(typeof client)['update-group-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateGroupQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['update-group-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateGroupQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-group-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['update-group-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['update-group-query']['post']>[0]
            options?: Parameters<(typeof client)['update-group-query']['post']>[1]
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
  const mutationDefaults = getPostUpdateGroupQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
