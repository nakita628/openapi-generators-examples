import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getUserKey() {
  return ['user'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getWorkspaceSlugKey() {
  return ['{workspace_slug}'] as const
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

export function createUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWorkspacesQueryKey() {
  return ['workspaces', '/workspaces'] as const
}

export function getWorkspacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(options?: Parameters<typeof client.workspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesQueryKey>
  >({
    queryKey: getWorkspacesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWorkspacesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWorkspacesWorkspaceSlugQueryKey(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workspaces', '/workspaces/{workspace_slug}', params, keyArgs] as const
}

export function getWorkspacesWorkspaceSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceSlugQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceSlugQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspacesWorkspaceSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.workspaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspacesWorkspaceSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspacesWorkspaceSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWorkspaceSlugActivitiesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{workspace_slug}', '/{workspace_slug}/activities', params, keyArgs] as const
}

export function getWorkspaceSlugActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugActivitiesQueryKey>
  >({
    queryKey: getWorkspaceSlugActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['activities']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['activities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['activities']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugActivitiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostWorkspaceSlugActivitiesMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/activities', 'POST'] as const
}

export function getPostWorkspaceSlugActivitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['activities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['activities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['activities']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['activities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspaceSlugActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).activities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorkspaceSlugActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['activities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['activities']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['activities']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['activities']['post']>[1]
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
    const mutationDefaults = getPostWorkspaceSlugActivitiesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkspaceSlugActivitiesIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['activities']>[0],
) {
  return ['{workspace_slug}', '/{workspace_slug}/activities/{id}', params, params2] as const
}

export function getWorkspaceSlugActivitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['activities']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['activities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['activities']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['activities']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugActivitiesIdQueryKey>
  >({
    queryKey: getWorkspaceSlugActivitiesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .activities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugActivitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['activities']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['activities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['activities']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugActivitiesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['activities']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugActivitiesIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getWorkspaceSlugActivityTypesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{workspace_slug}', '/{workspace_slug}/activity_types', params] as const
}

export function getWorkspaceSlugActivityTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['activity_types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['activity_types']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['activity_types']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['activity_types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugActivityTypesQueryKey>
  >({
    queryKey: getWorkspaceSlugActivityTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).activity_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugActivityTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['activity_types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['activity_types']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['activity_types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugActivityTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['activity_types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugActivityTypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWorkspaceSlugMembersQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{workspace_slug}', '/{workspace_slug}/members', params, keyArgs] as const
}

export function getWorkspaceSlugMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugMembersQueryKey>
  >({
    queryKey: getWorkspaceSlugMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugMembersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostWorkspaceSlugMembersMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/members', 'POST'] as const
}

export function getPostWorkspaceSlugMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspaceSlugMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorkspaceSlugMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['members']['post']>[1]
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
    const mutationDefaults = getPostWorkspaceSlugMembersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkspaceSlugMembersFindQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['members']['find']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{workspace_slug}', '/{workspace_slug}/members/find', params, keyArgs] as const
}

export function getWorkspaceSlugMembersFindQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['members']['find']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['members']['find']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['members']['find']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['members']['find']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugMembersFindQueryKey>
  >({
    queryKey: getWorkspaceSlugMembersFindQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).members.find.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugMembersFind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['members']['find']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['members']['find']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['members']['find']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugMembersFindQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['members']['find']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugMembersFindQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWorkspaceSlugMembersMemberSlugQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
) {
  return ['{workspace_slug}', '/{workspace_slug}/members/{member_slug}', params, params2] as const
}

export function getWorkspaceSlugMembersMemberSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugMembersMemberSlugQueryKey>
  >({
    queryKey: getWorkspaceSlugMembersMemberSlugQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .members(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugMembersMemberSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugMembersMemberSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugMembersMemberSlugQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutWorkspaceSlugMembersMemberSlugMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/members/{member_slug}', 'PUT'] as const
}

export function getPutWorkspaceSlugMembersMemberSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['members']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspaceSlugMembersMemberSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).members(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutWorkspaceSlugMembersMemberSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['members']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['put']>[1]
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
    const mutationDefaults = getPutWorkspaceSlugMembersMemberSlugMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteWorkspaceSlugMembersMemberSlugMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/members/{member_slug}', 'DELETE'] as const
}

export function getDeleteWorkspaceSlugMembersMemberSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspaceSlugMembersMemberSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWorkspaceSlugMembersMemberSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['members']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['delete']>[1]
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
    const mutationDefaults = getDeleteWorkspaceSlugMembersMemberSlugMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkspaceSlugMembersMemberSlugActivitiesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{workspace_slug}',
    '/{workspace_slug}/members/{member_slug}/activities',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkspaceSlugMembersMemberSlugActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugMembersMemberSlugActivitiesQueryKey>
  >({
    queryKey: getWorkspaceSlugMembersMemberSlugActivitiesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .members(params2)
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugMembersMemberSlugActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugMembersMemberSlugActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['activities']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugMembersMemberSlugActivitiesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostWorkspaceSlugMembersMemberSlugActivitiesMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/members/{member_slug}/activities', 'POST'] as const
}

export function getPostWorkspaceSlugMembersMemberSlugActivitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['members']>['activities']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['members']>['activities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspaceSlugMembersMemberSlugActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).members(params2).activities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorkspaceSlugMembersMemberSlugActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['members']>['activities']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['members']>['activities']['post']
            >[1]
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
    const mutationDefaults = getPostWorkspaceSlugMembersMemberSlugActivitiesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutWorkspaceSlugMembersMemberSlugActivitiesIdMutationKey() {
  return [
    '{workspace_slug}',
    '/{workspace_slug}/members/{member_slug}/activities/{id}',
    'PUT',
  ] as const
}

export function getPutWorkspaceSlugMembersMemberSlugActivitiesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['members']>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspaceSlugMembersMemberSlugActivitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .members(params2)
        .activities(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutWorkspaceSlugMembersMemberSlugActivitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['members']>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['put']
            >[1]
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
    const mutationDefaults = getPutWorkspaceSlugMembersMemberSlugActivitiesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteWorkspaceSlugMembersMemberSlugActivitiesIdMutationKey() {
  return [
    '{workspace_slug}',
    '/{workspace_slug}/members/{member_slug}/activities/{id}',
    'DELETE',
  ] as const
}

export function getDeleteWorkspaceSlugMembersMemberSlugActivitiesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['members']>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspaceSlugMembersMemberSlugActivitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .members(params2)
        .activities(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWorkspaceSlugMembersMemberSlugActivitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['members']>['activities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['members']>['activities']>['delete']
            >[1]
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
    const mutationDefaults = getDeleteWorkspaceSlugMembersMemberSlugActivitiesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWorkspaceSlugMembersMemberSlugIdentitiesMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/members/{member_slug}/identities', 'POST'] as const
}

export function getPostWorkspaceSlugMembersMemberSlugIdentitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['members']>['identities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['identities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['members']>['identities']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['members']>['identities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspaceSlugMembersMemberSlugIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).members(params2).identities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorkspaceSlugMembersMemberSlugIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['members']>['identities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['members']>['identities']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['members']>['identities']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['members']>['identities']['post']
            >[1]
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
    const mutationDefaults = getPostWorkspaceSlugMembersMemberSlugIdentitiesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteWorkspaceSlugMembersMemberSlugIdentitiesMutationKey() {
  return [
    '{workspace_slug}',
    '/{workspace_slug}/members/{member_slug}/identities',
    'DELETE',
  ] as const
}

export function getDeleteWorkspaceSlugMembersMemberSlugIdentitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['members']>['identities']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['identities']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['members']>['identities']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['members']>['identities']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspaceSlugMembersMemberSlugIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).members(params2).identities.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWorkspaceSlugMembersMemberSlugIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['members']>['identities']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['members']>['identities']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['members']>['identities']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['members']>['identities']['delete']
            >[1]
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
    const mutationDefaults = getDeleteWorkspaceSlugMembersMemberSlugIdentitiesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkspaceSlugMembersMemberSlugNotesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{workspace_slug}',
    '/{workspace_slug}/members/{member_slug}/notes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkspaceSlugMembersMemberSlugNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['notes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugMembersMemberSlugNotesQueryKey>
  >({
    queryKey: getWorkspaceSlugMembersMemberSlugNotesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .members(params2)
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugMembersMemberSlugNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugMembersMemberSlugNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['notes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugMembersMemberSlugNotesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostWorkspaceSlugMembersMemberSlugNotesMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/members/{member_slug}/notes', 'POST'] as const
}

export function getPostWorkspaceSlugMembersMemberSlugNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['members']>['notes']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['members']>['notes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspaceSlugMembersMemberSlugNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).members(params2).notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorkspaceSlugMembersMemberSlugNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['members']>['notes']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['members']>['notes']['post']
            >[1]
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
    const mutationDefaults = getPostWorkspaceSlugMembersMemberSlugNotesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutWorkspaceSlugMembersMemberSlugNotesIdMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/members/{member_slug}/notes/{id}', 'PUT'] as const
}

export function getPutWorkspaceSlugMembersMemberSlugNotesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['members']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['members']>['notes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspaceSlugMembersMemberSlugNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .members(params2)
        .notes(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutWorkspaceSlugMembersMemberSlugNotesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['members']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['members']>['notes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['members']>['notes']>['put']
            >[1]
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
    const mutationDefaults = getPutWorkspaceSlugMembersMemberSlugNotesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkspaceSlugOrganizationsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['organizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{workspace_slug}', '/{workspace_slug}/organizations', params, keyArgs] as const
}

export function getWorkspaceSlugOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['organizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['organizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugOrganizationsQueryKey>
  >({
    queryKey: getWorkspaceSlugOrganizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugOrganizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['organizations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['organizations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugOrganizationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['organizations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugOrganizationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWorkspaceSlugOrganizationsOrganizationIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['organizations']>[0],
) {
  return [
    '{workspace_slug}',
    '/{workspace_slug}/organizations/{organization_id}',
    params,
    params2,
  ] as const
}

export function getWorkspaceSlugOrganizationsOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['organizations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['organizations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugOrganizationsOrganizationIdQueryKey>
  >({
    queryKey: getWorkspaceSlugOrganizationsOrganizationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .organizations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['organizations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugOrganizationsOrganizationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['organizations']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugOrganizationsOrganizationIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutWorkspaceSlugOrganizationsOrganizationIdMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/organizations/{organization_id}', 'PUT'] as const
}

export function getPutWorkspaceSlugOrganizationsOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['organizations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['organizations']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['organizations']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspaceSlugOrganizationsOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).organizations(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutWorkspaceSlugOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['organizations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['organizations']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['organizations']>['put']>[1]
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
    const mutationDefaults = getPutWorkspaceSlugOrganizationsOrganizationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkspaceSlugOrganizationsOrganizationIdActivitiesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['organizations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['organizations']>['activities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{workspace_slug}',
    '/{workspace_slug}/organizations/{organization_id}/activities',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkspaceSlugOrganizationsOrganizationIdActivitiesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['activities']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['organizations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['organizations']>['activities']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['activities']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugOrganizationsOrganizationIdActivitiesQueryKey>
  >({
    queryKey: getWorkspaceSlugOrganizationsOrganizationIdActivitiesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .organizations(params2)
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugOrganizationsOrganizationIdActivities<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['activities']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['organizations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['organizations']>['activities']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugOrganizationsOrganizationIdActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['organizations']>['activities']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugOrganizationsOrganizationIdActivitiesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getWorkspaceSlugOrganizationsOrganizationIdMembersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['organizations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['organizations']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{workspace_slug}',
    '/{workspace_slug}/organizations/{organization_id}/members',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getWorkspaceSlugOrganizationsOrganizationIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['organizations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['organizations']>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugOrganizationsOrganizationIdMembersQueryKey>
  >({
    queryKey: getWorkspaceSlugOrganizationsOrganizationIdMembersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .organizations(params2)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugOrganizationsOrganizationIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['organizations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['organizations']>['members']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugOrganizationsOrganizationIdMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['organizations']>['members']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugOrganizationsOrganizationIdMembersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getWorkspaceSlugReportsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{workspace_slug}', '/{workspace_slug}/reports', params, keyArgs] as const
}

export function getWorkspaceSlugReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['reports']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugReportsQueryKey>
  >({
    queryKey: getWorkspaceSlugReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['reports']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['reports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['reports']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugReportsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getWorkspaceSlugWebhooksQueryKey(params: Parameters<typeof client>[0]) {
  return ['{workspace_slug}', '/{workspace_slug}/webhooks', params] as const
}

export function getWorkspaceSlugWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugWebhooksQueryKey>
  >({
    queryKey: getWorkspaceSlugWebhooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['webhooks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugWebhooksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostWorkspaceSlugWebhooksMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/webhooks', 'POST'] as const
}

export function getPostWorkspaceSlugWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspaceSlugWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorkspaceSlugWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['webhooks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['webhooks']['post']>[1]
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
    const mutationDefaults = getPostWorkspaceSlugWebhooksMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWorkspaceSlugWebhooksIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['webhooks']>[0],
) {
  return ['{workspace_slug}', '/{workspace_slug}/webhooks/{id}', params, params2] as const
}

export function getWorkspaceSlugWebhooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['webhooks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['webhooks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspaceSlugWebhooksIdQueryKey>
  >({
    queryKey: getWorkspaceSlugWebhooksIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .webhooks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWorkspaceSlugWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['webhooks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWorkspaceSlugWebhooksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['webhooks']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkspaceSlugWebhooksIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutWorkspaceSlugWebhooksIdMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/webhooks/{id}', 'PUT'] as const
}

export function getPutWorkspaceSlugWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['webhooks']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['webhooks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspaceSlugWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).webhooks(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutWorkspaceSlugWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['webhooks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['webhooks']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['webhooks']>['put']>[1]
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
    const mutationDefaults = getPutWorkspaceSlugWebhooksIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteWorkspaceSlugWebhooksIdMutationKey() {
  return ['{workspace_slug}', '/{workspace_slug}/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteWorkspaceSlugWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['webhooks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspaceSlugWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).webhooks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWorkspaceSlugWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['webhooks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['webhooks']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['webhooks']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['webhooks']>['delete']>[1]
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
    const mutationDefaults = getDeleteWorkspaceSlugWebhooksIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
