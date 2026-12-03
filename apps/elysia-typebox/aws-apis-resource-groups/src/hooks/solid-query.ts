import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostDeleteGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delete-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostGetAccountSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['get-account-settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetAccountSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostGetGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['get-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostGetGroupConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['get-group-configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetGroupConfigurationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostGetGroupQuery<
  TError = Exclude<Awaited<ReturnType<(typeof client)['get-group-query']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetGroupQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getResourcesArnTagsQueryKey(params: Parameters<typeof client.resources>[0]) {
  return ['resources', '/resources/{Arn}/tags', params] as const
}

export function getResourcesArnTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources>[0],
  options?: Parameters<ReturnType<typeof client.resources>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesArnTagsQueryKey>
  >({
    queryKey: getResourcesArnTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createResourcesArnTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getResourcesArnTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getResourcesArnTagsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.resources>[0]) {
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
      const { data, error } = await client.resources(params).tags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutResourcesArnTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutResourcesArnTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.resources>[0]) {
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
      const { data, error } = await client.resources(params).tags.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchResourcesArnTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['tags']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.resources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchResourcesArnTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostGroupResources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['group-resources']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupResourcesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostListGroupResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['list-group-resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListGroupResourcesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostGroupsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups-list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostPutGroupConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['put-group-configuration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPutGroupConfigurationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostResourcesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostResourcesSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUngroupResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ungroup-resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUngroupResourcesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUpdateAccountSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-account-settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateAccountSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUpdateGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['update-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateGroupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUpdateGroupQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['update-group-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateGroupQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
