import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getEdgeKey() {
  return ['edge'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getInviteKey() {
  return ['invite'] as const
}

export function getReadyKey() {
  return ['ready'] as const
}

export function getApiAdminProjectsQueryKey(
  options?: Parameters<typeof client.api.admin.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/projects', keyArgs] as const
}

export function getApiAdminProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsQueryKey>
  >({
    queryKey: getApiAdminProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.projects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminProjectsMutationKey() {
  return ['api', '/api/admin/projects', 'POST'] as const
}

export function getPostApiAdminProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.projects.post>[0]
      options?: Parameters<typeof client.api.admin.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.projects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.projects.post>[0]
            options?: Parameters<typeof client.api.admin.projects.post>[1]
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
    const mutationDefaults = getPostApiAdminProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsValidateMutationKey() {
  return ['api', '/api/admin/projects/validate', 'POST'] as const
}

export function getPostApiAdminProjectsValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.projects.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.projects.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.projects.validate.post>[0]
      options?: Parameters<typeof client.api.admin.projects.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.projects.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.projects.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.projects.validate.post>[0]
            options?: Parameters<typeof client.api.admin.projects.validate.post>[1]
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
    const mutationDefaults = getPostApiAdminProjectsValidateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiAdminProjectsProjectIdMutationKey() {
  return ['api', '/api/admin/projects/{projectId}', 'PUT'] as const
}

export function getPutApiAdminProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['put']>[1]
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
    const mutationDefaults = getPutApiAdminProjectsProjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminProjectsProjectIdMutationKey() {
  return ['api', '/api/admin/projects/{projectId}', 'DELETE'] as const
}

export function getDeleteApiAdminProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminProjectsProjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiAdminProjectsProjectIdSettingsMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/settings', 'PUT'] as const
}

export function getPutApiAdminProjectsProjectIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['settings']['put']>[1]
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
    const mutationDefaults = getPutApiAdminProjectsProjectIdSettingsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsArchiveProjectIdMutationKey() {
  return ['api', '/api/admin/projects/archive/{projectId}', 'POST'] as const
}

export function getPostApiAdminProjectsArchiveProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.archive>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects.archive>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.archive>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.projects.archive>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects.archive>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsArchiveProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects.archive(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsArchiveProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.archive>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects.archive>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.archive>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.projects.archive>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects.archive>['post']>[1]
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
    const mutationDefaults = getPostApiAdminProjectsArchiveProjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsReviveProjectIdMutationKey() {
  return ['api', '/api/admin/projects/revive/{projectId}', 'POST'] as const
}

export function getPostApiAdminProjectsReviveProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.revive>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects.revive>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.revive>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.projects.revive>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects.revive>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsReviveProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects.revive(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsReviveProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.revive>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects.revive>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.revive>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.projects.revive>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects.revive>['post']>[1]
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
    const mutationDefaults = getPostApiAdminProjectsReviveProjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdAccessQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/access', params] as const
}

export function getApiAdminProjectsProjectIdAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdAccessQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdAccessQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdAccessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdAccessQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminProjectsProjectIdAccessMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/access', 'PUT'] as const
}

export function getPutApiAdminProjectsProjectIdAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['access']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).access.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['access']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['put']>[1]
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
    const mutationDefaults = getPutApiAdminProjectsProjectIdAccessMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdAccessMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/access', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['access']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).access.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['access']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['post']>[1]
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdAccessMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminProjectsRolesRoleIdAccessQueryKey(
  params: Parameters<typeof client.api.admin.projects.roles>[0],
) {
  return ['api', '/api/admin/projects/roles/{roleId}/access', params] as const
}

export function getApiAdminProjectsRolesRoleIdAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects.roles>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsRolesRoleIdAccessQueryKey>
  >({
    queryKey: getApiAdminProjectsRolesRoleIdAccessQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.projects
        .roles(params)
        .access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsRolesRoleIdAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects.roles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsRolesRoleIdAccessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsRolesRoleIdAccessQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminProjectsProjectIdUsersUserIdRolesMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/users/{userId}/roles', 'PUT'] as const
}

export function getPutApiAdminProjectsProjectIdUsersUserIdRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdUsersUserIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .users(params2)
        .roles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdUsersUserIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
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
    const mutationDefaults = getPutApiAdminProjectsProjectIdUsersUserIdRolesMutationOptions<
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

export function getDeleteApiAdminProjectsProjectIdUsersUserIdRolesMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/users/{userId}/roles', 'DELETE'] as const
}

export function getDeleteApiAdminProjectsProjectIdUsersUserIdRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdUsersUserIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .users(params2)
        .roles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdUsersUserIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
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
    const mutationDefaults = getDeleteApiAdminProjectsProjectIdUsersUserIdRolesMutationOptions<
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

export function getPutApiAdminProjectsProjectIdGroupsGroupIdRolesMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/groups/{groupId}/roles', 'PUT'] as const
}

export function getPutApiAdminProjectsProjectIdGroupsGroupIdRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdGroupsGroupIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .groups(params2)
        .roles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdGroupsGroupIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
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
    const mutationDefaults = getPutApiAdminProjectsProjectIdGroupsGroupIdRolesMutationOptions<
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

export function getDeleteApiAdminProjectsProjectIdGroupsGroupIdRolesMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/groups/{groupId}/roles', 'DELETE'] as const
}

export function getDeleteApiAdminProjectsProjectIdGroupsGroupIdRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdGroupsGroupIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .groups(params2)
        .roles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdGroupsGroupIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['groups']
                >['roles']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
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
    const mutationDefaults = getDeleteApiAdminProjectsProjectIdGroupsGroupIdRolesMutationOptions<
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

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/changeProject',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['changeProject']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['changeProject']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['changeProject']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['changeProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .changeProject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesFeatureNameChangeProject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['changeProject']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['changeProject']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['changeProject']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['changeProject']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectMutationOptions<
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

export function getApiAdminPermissionsQueryKey() {
  return ['api', '/api/admin/permissions'] as const
}

export function getApiAdminPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.permissions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.permissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.permissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminPermissionsQueryKey>
  >({
    queryKey: getApiAdminPermissionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminPermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.permissions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.permissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.permissions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminPermissionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminMetricsRpsQueryKey() {
  return ['api', '/api/admin/metrics/rps'] as const
}

export function getApiAdminMetricsRpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.metrics.rps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMetricsRpsQueryKey>
  >({
    queryKey: getApiAdminMetricsRpsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.metrics.rps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMetricsRps<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMetricsRpsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.metrics.rps.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminMetricsRpsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminMetricsTrafficQueryKey(
  options: Parameters<typeof client.api.admin.metrics.traffic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/metrics/traffic', keyArgs] as const
}

export function getApiAdminMetricsTrafficQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>['error'], null>,
>(options: Parameters<typeof client.api.admin.metrics.traffic.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMetricsTrafficQueryKey>
  >({
    queryKey: getApiAdminMetricsTrafficQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.metrics.traffic.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMetricsTraffic<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMetricsTrafficQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.admin.metrics.traffic.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiAdminMetricsTrafficQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminMetricsConnectionQueryKey(
  options: Parameters<typeof client.api.admin.metrics.connection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/metrics/connection', keyArgs] as const
}

export function getApiAdminMetricsConnectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.admin.metrics.connection.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMetricsConnectionQueryKey>
  >({
    queryKey: getApiAdminMetricsConnectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.metrics.connection.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMetricsConnection<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMetricsConnectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.admin.metrics.connection.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiAdminMetricsConnectionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminMetricsRequestQueryKey(
  options: Parameters<typeof client.api.admin.metrics.request.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/metrics/request', keyArgs] as const
}

export function getApiAdminMetricsRequestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>['error'], null>,
>(options: Parameters<typeof client.api.admin.metrics.request.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMetricsRequestQueryKey>
  >({
    queryKey: getApiAdminMetricsRequestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.metrics.request.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMetricsRequest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMetricsRequestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.admin.metrics.request.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiAdminMetricsRequestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminNotificationsQueryKey() {
  return ['api', '/api/admin/notifications'] as const
}

export function getApiAdminNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.notifications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.notifications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminNotificationsQueryKey>
  >({
    queryKey: getApiAdminNotificationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.notifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.notifications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.notifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminNotificationsReadMutationKey() {
  return ['api', '/api/admin/notifications/read', 'POST'] as const
}

export function getPostApiAdminNotificationsReadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.notifications.read.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.notifications.read.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.notifications.read.post>[0]
      options?: Parameters<typeof client.api.admin.notifications.read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminNotificationsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.notifications.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminNotificationsRead<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.notifications.read.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.notifications.read.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.notifications.read.post>[0]
            options?: Parameters<typeof client.api.admin.notifications.read.post>[1]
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
    const mutationDefaults = getPostApiAdminNotificationsReadMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminInsightsLifecycleQueryKey(
  options?: Parameters<typeof client.api.admin.insights.lifecycle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/insights/lifecycle', keyArgs] as const
}

export function getApiAdminInsightsLifecycleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.admin.insights.lifecycle.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminInsightsLifecycleQueryKey>
  >({
    queryKey: getApiAdminInsightsLifecycleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.insights.lifecycle.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminInsightsLifecycle<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminInsightsLifecycleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.insights.lifecycle.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminInsightsLifecycleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminInsightsQueryKey(
  options?: Parameters<typeof client.api.admin.insights.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/insights', keyArgs] as const
}

export function getApiAdminInsightsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.insights.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.insights.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.insights.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.insights.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminInsightsQueryKey>
  >({
    queryKey: getApiAdminInsightsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.insights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminInsights<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.insights.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.insights.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.insights.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminInsightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.insights.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminInsightsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutApiAdminEmailSubscriptionSubscriptionMutationKey() {
  return ['api', '/api/admin/email-subscription/{subscription}', 'PUT'] as const
}

export function getPutApiAdminEmailSubscriptionSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['email-subscription']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminEmailSubscriptionSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['email-subscription'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminEmailSubscriptionSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['email-subscription']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api.admin)['email-subscription']>['put']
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
    const mutationDefaults = getPutApiAdminEmailSubscriptionSubscriptionMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminEmailSubscriptionSubscriptionMutationKey() {
  return ['api', '/api/admin/email-subscription/{subscription}', 'DELETE'] as const
}

export function getDeleteApiAdminEmailSubscriptionSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['email-subscription']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminEmailSubscriptionSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['email-subscription'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminEmailSubscriptionSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['email-subscription']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api.admin)['email-subscription']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.admin)['email-subscription']>['delete']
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
    const mutationDefaults = getDeleteApiAdminEmailSubscriptionSubscriptionMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminLicensedUsersQueryKey() {
  return ['api', '/api/admin/licensed-users'] as const
}

export function getApiAdminLicensedUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['licensed-users']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminLicensedUsersQueryKey>
  >({
    queryKey: getApiAdminLicensedUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['licensed-users'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminLicensedUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminLicensedUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['licensed-users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminLicensedUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiClientMetricsEdgeMutationKey() {
  return ['api', '/api/client/metrics/edge', 'POST'] as const
}

export function getPostApiClientMetricsEdgeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.metrics.edge.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.client.metrics.edge.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.client.metrics.edge.post>[0]
      options?: Parameters<typeof client.api.client.metrics.edge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClientMetricsEdgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.client.metrics.edge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiClientMetricsEdge<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.metrics.edge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.client.metrics.edge.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.client.metrics.edge.post>[0]
            options?: Parameters<typeof client.api.client.metrics.edge.post>[1]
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
    const mutationDefaults = getPostApiClientMetricsEdgeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiClientEdgeLicensingHeartbeatMutationKey() {
  return ['api', '/api/client/edge-licensing/heartbeat', 'POST'] as const
}

export function getPostApiClientEdgeLicensingHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>[0]
      options?: Parameters<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClientEdgeLicensingHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.client['edge-licensing'].heartbeat.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiClientEdgeLicensingHeartbeat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>[0]
            options?: Parameters<
              (typeof client.api.client)['edge-licensing']['heartbeat']['post']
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
    const mutationDefaults = getPostApiClientEdgeLicensingHeartbeatMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReadyQueryKey() {
  return ['ready', '/ready'] as const
}

export function getReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReadyQueryKey>
  >({
    queryKey: getReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReadyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReadyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInviteTokenValidateQueryKey(params: Parameters<typeof client.invite>[0]) {
  return ['invite', '/invite/{token}/validate', params] as const
}

export function getInviteTokenValidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invite>[0],
  options?: Parameters<ReturnType<typeof client.invite>['validate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInviteTokenValidateQueryKey>
  >({
    queryKey: getInviteTokenValidateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .invite(params)
        .validate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInviteTokenValidate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.invite>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInviteTokenValidateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invite>['validate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getInviteTokenValidateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostInviteTokenSignupMutationKey() {
  return ['invite', '/invite/{token}/signup', 'POST'] as const
}

export function getPostInviteTokenSignupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invite>['signup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invite>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invite>['signup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invite>['signup']['post']>[0]
      options?: Parameters<ReturnType<typeof client.invite>['signup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInviteTokenSignupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invite(params).signup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInviteTokenSignup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invite>['signup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.invite>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invite>['signup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.invite>['signup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invite>['signup']['post']>[1]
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
    const mutationDefaults = getPostInviteTokenSignupMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthSimpleLoginMutationKey() {
  return ['auth', '/auth/simple/login', 'POST'] as const
}

export function getPostAuthSimpleLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.simple.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.simple.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.simple.login.post>[0]
      options?: Parameters<typeof client.auth.simple.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthSimpleLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.simple.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthSimpleLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.simple.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.simple.login.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.auth.simple.login.post>[0]
            options?: Parameters<typeof client.auth.simple.login.post>[1]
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
    const mutationDefaults = getPostAuthSimpleLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAuthResetValidateQueryKey() {
  return ['auth', '/auth/reset/validate'] as const
}

export function getAuthResetValidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.reset.validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.reset.validate.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.reset.validate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.reset.validate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthResetValidateQueryKey>
  >({
    queryKey: getAuthResetValidateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.reset.validate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthResetValidate<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.reset.validate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.reset.validate.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.reset.validate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuthResetValidateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.reset.validate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthResetValidateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAuthResetPasswordMutationKey() {
  return ['auth', '/auth/reset/password', 'POST'] as const
}

export function getPostAuthResetPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.reset.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.reset.password.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.reset.password.post>[0]
      options?: Parameters<typeof client.auth.reset.password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.reset.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthResetPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.reset.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.reset.password.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.auth.reset.password.post>[0]
            options?: Parameters<typeof client.auth.reset.password.post>[1]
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
    const mutationDefaults = getPostAuthResetPasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthResetValidatePasswordMutationKey() {
  return ['auth', '/auth/reset/validate-password', 'POST'] as const
}

export function getPostAuthResetValidatePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.reset)['validate-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.auth.reset)['validate-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.auth.reset)['validate-password']['post']>[0]
      options?: Parameters<(typeof client.auth.reset)['validate-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthResetValidatePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.reset['validate-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthResetValidatePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.reset)['validate-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth.reset)['validate-password']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.auth.reset)['validate-password']['post']>[0]
            options?: Parameters<(typeof client.auth.reset)['validate-password']['post']>[1]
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
    const mutationDefaults = getPostAuthResetValidatePasswordMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthResetPasswordEmailMutationKey() {
  return ['auth', '/auth/reset/password-email', 'POST'] as const
}

export function getPostAuthResetPasswordEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.reset)['password-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.auth.reset)['password-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.auth.reset)['password-email']['post']>[0]
      options?: Parameters<(typeof client.auth.reset)['password-email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthResetPasswordEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.reset['password-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthResetPasswordEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.reset)['password-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.auth.reset)['password-email']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.auth.reset)['password-email']['post']>[0]
            options?: Parameters<(typeof client.auth.reset)['password-email']['post']>[1]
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
    const mutationDefaults = getPostAuthResetPasswordEmailMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminFeaturesValidateMutationKey() {
  return ['api', '/api/admin/features/validate', 'POST'] as const
}

export function getPostApiAdminFeaturesValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.features.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.features.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.features.validate.post>[0]
      options?: Parameters<typeof client.api.admin.features.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminFeaturesValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.features.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminFeaturesValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.features.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.features.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.features.validate.post>[0]
            options?: Parameters<typeof client.api.admin.features.validate.post>[1]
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
    const mutationDefaults = getPostApiAdminFeaturesValidateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminFeaturesFeatureNameTagsQueryKey(
  params: Parameters<typeof client.api.admin.features>[0],
) {
  return ['api', '/api/admin/features/{featureName}/tags', params] as const
}

export function getApiAdminFeaturesFeatureNameTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.features>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminFeaturesFeatureNameTagsQueryKey>
  >({
    queryKey: getApiAdminFeaturesFeatureNameTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .features(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminFeaturesFeatureNameTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.features>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminFeaturesFeatureNameTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminFeaturesFeatureNameTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminFeaturesFeatureNameTagsMutationKey() {
  return ['api', '/api/admin/features/{featureName}/tags', 'PUT'] as const
}

export function getPutApiAdminFeaturesFeatureNameTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.features>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.features>['tags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminFeaturesFeatureNameTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.features(params).tags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminFeaturesFeatureNameTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.features>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.features>['tags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['put']>[1]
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
    const mutationDefaults = getPutApiAdminFeaturesFeatureNameTagsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminFeaturesFeatureNameTagsMutationKey() {
  return ['api', '/api/admin/features/{featureName}/tags', 'POST'] as const
}

export function getPostApiAdminFeaturesFeatureNameTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.features>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.features>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminFeaturesFeatureNameTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.features(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminFeaturesFeatureNameTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.features>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.features>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['post']>[1]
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
    const mutationDefaults = getPostApiAdminFeaturesFeatureNameTagsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminFeaturesFeatureNameTagsTypeValueMutationKey() {
  return ['api', '/api/admin/features/{featureName}/tags/{type}/{value}', 'DELETE'] as const
}

export function getDeleteApiAdminFeaturesFeatureNameTagsTypeValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.features>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.features>['tags']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminFeaturesFeatureNameTagsTypeValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .features(params)
        .tags(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminFeaturesFeatureNameTagsTypeValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.features>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.features>['tags']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.admin.features>['tags']>
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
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
    const mutationDefaults = getDeleteApiAdminFeaturesFeatureNameTagsTypeValueMutationOptions<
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

export function getApiAdminFeatureTypesQueryKey() {
  return ['api', '/api/admin/feature-types'] as const
}

export function getApiAdminFeatureTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['feature-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminFeatureTypesQueryKey>
  >({
    queryKey: getApiAdminFeatureTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['feature-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminFeatureTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminFeatureTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['feature-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminFeatureTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutApiAdminFeatureTypesIdLifetimeMutationKey() {
  return ['api', '/api/admin/feature-types/{id}/lifetime', 'PUT'] as const
}

export function getPutApiAdminFeatureTypesIdLifetimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['feature-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminFeatureTypesIdLifetimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['feature-types'](params).lifetime.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminFeatureTypesIdLifetime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['feature-types']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']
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
    const mutationDefaults = getPutApiAdminFeatureTypesIdLifetimeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminArchiveFeatureNameMutationKey() {
  return ['api', '/api/admin/archive/{featureName}', 'DELETE'] as const
}

export function getDeleteApiAdminArchiveFeatureNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.archive>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.archive>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.archive>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.archive>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.archive>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminArchiveFeatureNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.archive(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminArchiveFeatureName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.archive>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.archive>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.archive>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.archive>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.archive>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminArchiveFeatureNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminArchiveReviveFeatureNameMutationKey() {
  return ['api', '/api/admin/archive/revive/{featureName}', 'POST'] as const
}

export function getPostApiAdminArchiveReviveFeatureNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.archive.revive>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.archive.revive>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.archive.revive>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.archive.revive>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.archive.revive>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminArchiveReviveFeatureNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.archive.revive(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminArchiveReviveFeatureName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.archive.revive>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.archive.revive>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.archive.revive>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.archive.revive>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.archive.revive>['post']>[1]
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
    const mutationDefaults = getPostApiAdminArchiveReviveFeatureNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminStrategiesQueryKey() {
  return ['api', '/api/admin/strategies'] as const
}

export function getApiAdminStrategiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.strategies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.strategies.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.strategies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.strategies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminStrategiesQueryKey>
  >({
    queryKey: getApiAdminStrategiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.strategies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminStrategies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.strategies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.strategies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.strategies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminStrategiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.strategies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminStrategiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminStrategiesMutationKey() {
  return ['api', '/api/admin/strategies', 'POST'] as const
}

export function getPostApiAdminStrategiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.strategies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.strategies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.strategies.post>[0]
      options?: Parameters<typeof client.api.admin.strategies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminStrategiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.strategies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminStrategies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.strategies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.strategies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.strategies.post>[0]
            options?: Parameters<typeof client.api.admin.strategies.post>[1]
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
    const mutationDefaults = getPostApiAdminStrategiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminStrategiesNameQueryKey(
  params: Parameters<typeof client.api.admin.strategies>[0],
) {
  return ['api', '/api/admin/strategies/{name}', params] as const
}

export function getApiAdminStrategiesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.strategies>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.strategies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminStrategiesNameQueryKey>
  >({
    queryKey: getApiAdminStrategiesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .strategies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminStrategiesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.strategies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminStrategiesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.strategies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminStrategiesNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminStrategiesNameMutationKey() {
  return ['api', '/api/admin/strategies/{name}', 'PUT'] as const
}

export function getPutApiAdminStrategiesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.strategies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.strategies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.strategies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminStrategiesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.strategies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminStrategiesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.strategies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.strategies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.strategies>['put']>[1]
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
    const mutationDefaults = getPutApiAdminStrategiesNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminStrategiesNameMutationKey() {
  return ['api', '/api/admin/strategies/{name}', 'DELETE'] as const
}

export function getDeleteApiAdminStrategiesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.strategies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.strategies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.strategies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminStrategiesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.strategies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminStrategiesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.strategies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.strategies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.strategies>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminStrategiesNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminStrategiesStrategyNameDeprecateMutationKey() {
  return ['api', '/api/admin/strategies/{strategyName}/deprecate', 'POST'] as const
}

export function getPostApiAdminStrategiesStrategyNameDeprecateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.strategies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminStrategiesStrategyNameDeprecateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .strategies(params)
        .deprecate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminStrategiesStrategyNameDeprecate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.strategies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.admin.strategies>['deprecate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.strategies>['deprecate']['post']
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
    const mutationDefaults = getPostApiAdminStrategiesStrategyNameDeprecateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminStrategiesStrategyNameReactivateMutationKey() {
  return ['api', '/api/admin/strategies/{strategyName}/reactivate', 'POST'] as const
}

export function getPostApiAdminStrategiesStrategyNameReactivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.strategies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminStrategiesStrategyNameReactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .strategies(params)
        .reactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminStrategiesStrategyNameReactivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.strategies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.admin.strategies>['reactivate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.strategies>['reactivate']['post']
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
    const mutationDefaults = getPostApiAdminStrategiesStrategyNameReactivateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminEventsQueryKey(
  options?: Parameters<typeof client.api.admin.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/events', keyArgs] as const
}

export function getApiAdminEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.admin.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.events.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminEventsQueryKey>
  >({
    queryKey: getApiAdminEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminEvents<
  TData = Extract<Awaited<ReturnType<typeof client.api.admin.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.admin.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminEventsFeatureNameQueryKey(
  params: Parameters<typeof client.api.admin.events>[0],
) {
  return ['api', '/api/admin/events/{featureName}', params] as const
}

export function getApiAdminEventsFeatureNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.events>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminEventsFeatureNameQueryKey>
  >({
    queryKey: getApiAdminEventsFeatureNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminEventsFeatureName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminEventsFeatureNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.events>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminEventsFeatureNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminEventCreatorsQueryKey() {
  return ['api', '/api/admin/event-creators'] as const
}

export function getApiAdminEventCreatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['event-creators']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminEventCreatorsQueryKey>
  >({
    queryKey: getApiAdminEventCreatorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['event-creators'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminEventCreators<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminEventCreatorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['event-creators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminEventCreatorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminPlaygroundMutationKey() {
  return ['api', '/api/admin/playground', 'POST'] as const
}

export function getPostApiAdminPlaygroundMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.playground.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.playground.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.playground.post>[0]
      options?: Parameters<typeof client.api.admin.playground.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminPlaygroundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.playground.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminPlayground<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.playground.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.playground.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.playground.post>[0]
            options?: Parameters<typeof client.api.admin.playground.post>[1]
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
    const mutationDefaults = getPostApiAdminPlaygroundMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminPlaygroundAdvancedMutationKey() {
  return ['api', '/api/admin/playground/advanced', 'POST'] as const
}

export function getPostApiAdminPlaygroundAdvancedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.playground.advanced.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.playground.advanced.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.playground.advanced.post>[0]
      options?: Parameters<typeof client.api.admin.playground.advanced.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminPlaygroundAdvancedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.playground.advanced.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminPlaygroundAdvanced<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.playground.advanced.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.playground.advanced.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.playground.advanced.post>[0]
            options?: Parameters<typeof client.api.admin.playground.advanced.post>[1]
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
    const mutationDefaults = getPostApiAdminPlaygroundAdvancedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminPlaygroundFeaturesFeatureNameMutationKey() {
  return ['api', '/api/admin/playground/features/{featureName}', 'POST'] as const
}

export function getPostApiAdminPlaygroundFeaturesFeatureNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.playground.features>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.playground.features>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.playground.features>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.playground.features>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.playground.features>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminPlaygroundFeaturesFeatureNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.playground.features(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminPlaygroundFeaturesFeatureName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.playground.features>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.playground.features>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.playground.features>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.playground.features>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.playground.features>['post']>[1]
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
    const mutationDefaults = getPostApiAdminPlaygroundFeaturesFeatureNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminMetricsUnknownFlagsQueryKey() {
  return ['api', '/api/admin/metrics/unknown-flags'] as const
}

export function getApiAdminMetricsUnknownFlagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin.metrics)['unknown-flags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMetricsUnknownFlagsQueryKey>
  >({
    queryKey: getApiAdminMetricsUnknownFlagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.metrics['unknown-flags'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMetricsUnknownFlags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMetricsUnknownFlagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin.metrics)['unknown-flags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminMetricsUnknownFlagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminMetricsApplicationsAppNameQueryKey(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
) {
  return ['api', '/api/admin/metrics/applications/{appName}', params] as const
}

export function getApiAdminMetricsApplicationsAppNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMetricsApplicationsAppNameQueryKey>
  >({
    queryKey: getApiAdminMetricsApplicationsAppNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.metrics
        .applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMetricsApplicationsAppName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMetricsApplicationsAppNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminMetricsApplicationsAppNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminMetricsApplicationsAppNameMutationKey() {
  return ['api', '/api/admin/metrics/applications/{appName}', 'POST'] as const
}

export function getPostApiAdminMetricsApplicationsAppNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.metrics.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminMetricsApplicationsAppNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.metrics
        .applications(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminMetricsApplicationsAppName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.metrics.applications>['post']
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
    const mutationDefaults = getPostApiAdminMetricsApplicationsAppNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminMetricsApplicationsAppNameMutationKey() {
  return ['api', '/api/admin/metrics/applications/{appName}', 'DELETE'] as const
}

export function getDeleteApiAdminMetricsApplicationsAppNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.metrics.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminMetricsApplicationsAppNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.metrics
        .applications(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminMetricsApplicationsAppName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.metrics.applications>['delete']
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
    const mutationDefaults = getDeleteApiAdminMetricsApplicationsAppNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminMetricsApplicationsQueryKey(
  options?: Parameters<typeof client.api.admin.metrics.applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/metrics/applications', keyArgs] as const
}

export function getApiAdminMetricsApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.admin.metrics.applications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMetricsApplicationsQueryKey>
  >({
    queryKey: getApiAdminMetricsApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.metrics.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMetricsApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMetricsApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.metrics.applications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminMetricsApplicationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminMetricsApplicationsAppNameOverviewQueryKey(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
) {
  return ['api', '/api/admin/metrics/applications/{appName}/overview', params] as const
}

export function getApiAdminMetricsApplicationsAppNameOverviewQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMetricsApplicationsAppNameOverviewQueryKey>
  >({
    queryKey: getApiAdminMetricsApplicationsAppNameOverviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.metrics
        .applications(params)
        .overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMetricsApplicationsAppNameOverview<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMetricsApplicationsAppNameOverviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminMetricsApplicationsAppNameOverviewQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentQueryKey(
  params: Parameters<typeof client.api.admin.metrics.instances>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.metrics.instances>['environment']>[0],
) {
  return [
    'api',
    '/api/admin/metrics/instances/{appName}/environment/{environment}',
    params,
    params2,
  ] as const
}

export function getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.instances>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.metrics.instances>['environment']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentQueryKey>
  >({
    queryKey: getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.metrics
        .instances(params)
        .environment(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMetricsInstancesAppNameEnvironmentEnvironment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.metrics.instances>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.admin.metrics.instances>['environment']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.metrics.instances>['environment']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminMetricsSdksOutdatedQueryKey() {
  return ['api', '/api/admin/metrics/sdks/outdated'] as const
}

export function getApiAdminMetricsSdksOutdatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.admin.metrics.sdks.outdated.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMetricsSdksOutdatedQueryKey>
  >({
    queryKey: getApiAdminMetricsSdksOutdatedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.metrics.sdks.outdated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMetricsSdksOutdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMetricsSdksOutdatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.metrics.sdks.outdated.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminMetricsSdksOutdatedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminClientMetricsFeaturesNameRawQueryKey(
  params: Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
) {
  return ['api', '/api/admin/client-metrics/features/{name}/raw', params] as const
}

export function getApiAdminClientMetricsFeaturesNameRawQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminClientMetricsFeaturesNameRawQueryKey>
  >({
    queryKey: getApiAdminClientMetricsFeaturesNameRawQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['client-metrics']
        .features(params)
        .raw.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminClientMetricsFeaturesNameRaw<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminClientMetricsFeaturesNameRawQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminClientMetricsFeaturesNameRawQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminClientMetricsFeaturesNameQueryKey(
  params: Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
) {
  return ['api', '/api/admin/client-metrics/features/{name}', params] as const
}

export function getApiAdminClientMetricsFeaturesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminClientMetricsFeaturesNameQueryKey>
  >({
    queryKey: getApiAdminClientMetricsFeaturesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['client-metrics']
        .features(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminClientMetricsFeaturesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminClientMetricsFeaturesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminClientMetricsFeaturesNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminUserQueryKey() {
  return ['api', '/api/admin/user'] as const
}

export function getApiAdminUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.admin.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUserQueryKey>
  >({
    queryKey: getApiAdminUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.admin.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.admin.user.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminUserProfileQueryKey() {
  return ['api', '/api/admin/user/profile'] as const
}

export function getApiAdminUserProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.user.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.user.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUserProfileQueryKey>
  >({
    queryKey: getApiAdminUserProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.user.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUserProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.user.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.user.profile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUserProfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.user.profile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUserProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminUserChangePasswordMutationKey() {
  return ['api', '/api/admin/user/change-password', 'POST'] as const
}

export function getPostApiAdminUserChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.user)['change-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.user)['change-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin.user)['change-password']['post']>[0]
      options?: Parameters<(typeof client.api.admin.user)['change-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUserChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.user['change-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUserChangePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.user)['change-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin.user)['change-password']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin.user)['change-password']['post']>[0]
            options?: Parameters<(typeof client.api.admin.user)['change-password']['post']>[1]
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
    const mutationDefaults = getPostApiAdminUserChangePasswordMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminUserRolesQueryKey(
  options?: Parameters<typeof client.api.admin.user.roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/user/roles', keyArgs] as const
}

export function getApiAdminUserRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.user.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.user.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUserRolesQueryKey>
  >({
    queryKey: getApiAdminUserRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.user.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUserRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.user.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.roles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.user.roles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUserRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.user.roles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUserRolesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminUserTokensQueryKey() {
  return ['api', '/api/admin/user/tokens'] as const
}

export function getApiAdminUserTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.user.tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUserTokensQueryKey>
  >({
    queryKey: getApiAdminUserTokensQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.user.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUserTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUserTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.user.tokens.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUserTokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminUserTokensMutationKey() {
  return ['api', '/api/admin/user/tokens', 'POST'] as const
}

export function getPostApiAdminUserTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.user.tokens.post>[0]
      options?: Parameters<typeof client.api.admin.user.tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUserTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.user.tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUserTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.user.tokens.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.user.tokens.post>[0]
            options?: Parameters<typeof client.api.admin.user.tokens.post>[1]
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
    const mutationDefaults = getPostApiAdminUserTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminUserTokensIdMutationKey() {
  return ['api', '/api/admin/user/tokens/{id}', 'DELETE'] as const
}

export function getDeleteApiAdminUserTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.user.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.user.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.user.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.user.tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.user.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminUserTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.user.tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminUserTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.user.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.user.tokens>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.user.tokens>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.user.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.user.tokens>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminUserTokensIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminUiConfigQueryKey() {
  return ['api', '/api/admin/ui-config'] as const
}

export function getApiAdminUiConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['ui-config']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUiConfigQueryKey>
  >({
    queryKey: getApiAdminUiConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['ui-config'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUiConfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUiConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['ui-config']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUiConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminUiConfigCorsMutationKey() {
  return ['api', '/api/admin/ui-config/cors', 'POST'] as const
}

export function getPostApiAdminUiConfigCorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['ui-config']['cors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['ui-config']['cors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['ui-config']['cors']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['ui-config']['cors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUiConfigCorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['ui-config'].cors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUiConfigCors<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['ui-config']['cors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['ui-config']['cors']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['ui-config']['cors']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['ui-config']['cors']['post']>[1]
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
    const mutationDefaults = getPostApiAdminUiConfigCorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminContextQueryKey(
  options?: Parameters<typeof client.api.admin.context.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/context', keyArgs] as const
}

export function getApiAdminContextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.context.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.context.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.context.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.context.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminContextQueryKey>
  >({
    queryKey: getApiAdminContextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.context.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminContext<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.context.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.context.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.context.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminContextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.context.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminContextQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminContextMutationKey() {
  return ['api', '/api/admin/context', 'POST'] as const
}

export function getPostApiAdminContextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.context.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.context.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.context.post>[0]
      options?: Parameters<typeof client.api.admin.context.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminContextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.context.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminContext<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.context.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.context.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.context.post>[0]
            options?: Parameters<typeof client.api.admin.context.post>[1]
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
    const mutationDefaults = getPostApiAdminContextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminContextContextFieldQueryKey(
  params: Parameters<typeof client.api.admin.context>[0],
) {
  return ['api', '/api/admin/context/{contextField}', params] as const
}

export function getApiAdminContextContextFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.context>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminContextContextFieldQueryKey>
  >({
    queryKey: getApiAdminContextContextFieldQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .context(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminContextContextField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.context>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminContextContextFieldQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.context>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminContextContextFieldQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminContextContextFieldMutationKey() {
  return ['api', '/api/admin/context/{contextField}', 'PUT'] as const
}

export function getPutApiAdminContextContextFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.context>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.context>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.context>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminContextContextFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.context(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminContextContextField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.context>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.context>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.context>['put']>[1]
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
    const mutationDefaults = getPutApiAdminContextContextFieldMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminContextContextFieldMutationKey() {
  return ['api', '/api/admin/context/{contextField}', 'DELETE'] as const
}

export function getDeleteApiAdminContextContextFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.context>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.context>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.context>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminContextContextFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.context(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminContextContextField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.context>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.context>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.context>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminContextContextFieldMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminContextContextFieldStrategiesQueryKey(
  params: Parameters<typeof client.api.admin.context>[0],
) {
  return ['api', '/api/admin/context/{contextField}/strategies', params] as const
}

export function getApiAdminContextContextFieldStrategiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.context>['strategies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminContextContextFieldStrategiesQueryKey>
  >({
    queryKey: getApiAdminContextContextFieldStrategiesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .context(params)
        .strategies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminContextContextFieldStrategies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.context>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminContextContextFieldStrategiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.context>['strategies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminContextContextFieldStrategiesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminContextContextFieldLegalValuesMutationKey() {
  return ['api', '/api/admin/context/{contextField}/legal-values', 'POST'] as const
}

export function getPostApiAdminContextContextFieldLegalValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.context>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.context>['legal-values']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.context>['legal-values']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminContextContextFieldLegalValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .context(params)
        ['legal-values'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminContextContextFieldLegalValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.context>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.context>['legal-values']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.context>['legal-values']['post']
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
    const mutationDefaults = getPostApiAdminContextContextFieldLegalValuesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminContextContextFieldLegalValuesLegalValueMutationKey() {
  return ['api', '/api/admin/context/{contextField}/legal-values/{legalValue}', 'DELETE'] as const
}

export function getDeleteApiAdminContextContextFieldLegalValuesLegalValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.context>['legal-values']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminContextContextFieldLegalValuesLegalValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .context(params)
        ['legal-values'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminContextContextFieldLegalValuesLegalValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.context>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.context>['legal-values']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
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
    const mutationDefaults =
      getDeleteApiAdminContextContextFieldLegalValuesLegalValueMutationOptions<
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

export function getPostApiAdminContextValidateMutationKey() {
  return ['api', '/api/admin/context/validate', 'POST'] as const
}

export function getPostApiAdminContextValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.context.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.context.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.context.validate.post>[0]
      options?: Parameters<typeof client.api.admin.context.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminContextValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.context.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminContextValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.context.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.context.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.context.validate.post>[0]
            options?: Parameters<typeof client.api.admin.context.validate.post>[1]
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
    const mutationDefaults = getPostApiAdminContextValidateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminFeaturesBatchExportMutationKey() {
  return ['api', '/api/admin/features-batch/export', 'POST'] as const
}

export function getPostApiAdminFeaturesBatchExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['features-batch']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['features-batch']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['features-batch']['export']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['features-batch']['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminFeaturesBatchExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['features-batch'].export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminFeaturesBatchExport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['features-batch']['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['features-batch']['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['features-batch']['export']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['features-batch']['export']['post']>[1]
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
    const mutationDefaults = getPostApiAdminFeaturesBatchExportMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminFeaturesBatchValidateMutationKey() {
  return ['api', '/api/admin/features-batch/validate', 'POST'] as const
}

export function getPostApiAdminFeaturesBatchValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['features-batch']['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['features-batch']['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['features-batch']['validate']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['features-batch']['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminFeaturesBatchValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['features-batch'].validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminFeaturesBatchValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['features-batch']['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['features-batch']['validate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['features-batch']['validate']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['features-batch']['validate']['post']>[1]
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
    const mutationDefaults = getPostApiAdminFeaturesBatchValidateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminFeaturesBatchImportMutationKey() {
  return ['api', '/api/admin/features-batch/import', 'POST'] as const
}

export function getPostApiAdminFeaturesBatchImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['features-batch']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['features-batch']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['features-batch']['import']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['features-batch']['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminFeaturesBatchImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['features-batch'].import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminFeaturesBatchImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['features-batch']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['features-batch']['import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['features-batch']['import']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['features-batch']['import']['post']>[1]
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
    const mutationDefaults = getPostApiAdminFeaturesBatchImportMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminTagsQueryKey() {
  return ['api', '/api/admin/tags'] as const
}

export function getApiAdminTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.admin.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminTagsQueryKey>
  >({
    queryKey: getApiAdminTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.admin.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.admin.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminTagsMutationKey() {
  return ['api', '/api/admin/tags', 'POST'] as const
}

export function getPostApiAdminTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.tags.post>[0]
      options?: Parameters<typeof client.api.admin.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.admin.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.tags.post>[0]
            options?: Parameters<typeof client.api.admin.tags.post>[1]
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
    const mutationDefaults = getPostApiAdminTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminTagsTypeQueryKey(params: Parameters<typeof client.api.admin.tags>[0]) {
  return ['api', '/api/admin/tags/{type}', params] as const
}

export function getApiAdminTagsTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.tags>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.tags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminTagsTypeQueryKey>
  >({
    queryKey: getApiAdminTagsTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminTagsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminTagsTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminTagsTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminTagsTypeValueQueryKey(
  params: Parameters<typeof client.api.admin.tags>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.tags>>[0],
) {
  return ['api', '/api/admin/tags/{type}/{value}', params, params2] as const
}

export function getApiAdminTagsTypeValueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.tags>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.tags>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminTagsTypeValueQueryKey>
  >({
    queryKey: getApiAdminTagsTypeValueQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .tags(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminTagsTypeValue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.tags>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.tags>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminTagsTypeValueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminTagsTypeValueQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiAdminTagsTypeValueMutationKey() {
  return ['api', '/api/admin/tags/{type}/{value}', 'DELETE'] as const
}

export function getDeleteApiAdminTagsTypeValueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.tags>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.tags>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminTagsTypeValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.tags(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminTagsTypeValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.tags>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.tags>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminTagsTypeValueMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiAdminTagsTypeValueRenameMutationKey() {
  return ['api', '/api/admin/tags/{type}/{value}/rename', 'POST'] as const
}

export function getPostApiAdminTagsTypeValueRenameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.tags>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.tags>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminTagsTypeValueRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .tags(params)(params2)
        .rename.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminTagsTypeValueRename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.tags>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.tags>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']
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
    const mutationDefaults = getPostApiAdminTagsTypeValueRenameMutationOptions<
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

export function getApiAdminTagTypesQueryKey() {
  return ['api', '/api/admin/tag-types'] as const
}

export function getApiAdminTagTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['tag-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminTagTypesQueryKey>
  >({
    queryKey: getApiAdminTagTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['tag-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminTagTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminTagTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['tag-types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminTagTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminTagTypesMutationKey() {
  return ['api', '/api/admin/tag-types', 'POST'] as const
}

export function getPostApiAdminTagTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['tag-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['tag-types']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['tag-types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminTagTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['tag-types'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminTagTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['tag-types']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['tag-types']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['tag-types']['post']>[1]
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
    const mutationDefaults = getPostApiAdminTagTypesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminTagTypesValidateMutationKey() {
  return ['api', '/api/admin/tag-types/validate', 'POST'] as const
}

export function getPostApiAdminTagTypesValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['tag-types']['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['tag-types']['validate']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['tag-types']['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminTagTypesValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['tag-types'].validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminTagTypesValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['tag-types']['validate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['tag-types']['validate']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['tag-types']['validate']['post']>[1]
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
    const mutationDefaults = getPostApiAdminTagTypesValidateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminTagTypesNameQueryKey(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
) {
  return ['api', '/api/admin/tag-types/{name}', params] as const
}

export function getApiAdminTagTypesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminTagTypesNameQueryKey>
  >({
    queryKey: getApiAdminTagTypesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['tag-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminTagTypesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminTagTypesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminTagTypesNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminTagTypesNameMutationKey() {
  return ['api', '/api/admin/tag-types/{name}', 'PUT'] as const
}

export function getPutApiAdminTagTypesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['tag-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminTagTypesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['tag-types'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminTagTypesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['put']>[1]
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
    const mutationDefaults = getPutApiAdminTagTypesNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminTagTypesNameMutationKey() {
  return ['api', '/api/admin/tag-types/{name}', 'DELETE'] as const
}

export function getDeleteApiAdminTagTypesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['tag-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminTagTypesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['tag-types'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminTagTypesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminTagTypesNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminTagTypesNameValuesQueryKey(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/tag-types/{name}/values', params, keyArgs] as const
}

export function getApiAdminTagTypesNameValuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminTagTypesNameValuesQueryKey>
  >({
    queryKey: getApiAdminTagTypesNameValuesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['tag-types'](params).values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminTagTypesNameValues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminTagTypesNameValuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminTagTypesNameValuesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminAddonsQueryKey(
  options?: Parameters<typeof client.api.admin.addons.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/addons', keyArgs] as const
}

export function getApiAdminAddonsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.admin.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.addons.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.addons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.addons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminAddonsQueryKey>
  >({
    queryKey: getApiAdminAddonsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.addons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminAddons<
  TData = Extract<Awaited<ReturnType<typeof client.api.admin.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.addons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.admin.addons.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminAddonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.addons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminAddonsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminAddonsMutationKey() {
  return ['api', '/api/admin/addons', 'POST'] as const
}

export function getPostApiAdminAddonsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.addons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.addons.post>[0]
      options?: Parameters<typeof client.api.admin.addons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.addons.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.addons.post>[0]
            options?: Parameters<typeof client.api.admin.addons.post>[1]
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
    const mutationDefaults = getPostApiAdminAddonsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminAddonsIdQueryKey(params: Parameters<typeof client.api.admin.addons>[0]) {
  return ['api', '/api/admin/addons/{id}', params] as const
}

export function getApiAdminAddonsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.addons>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.addons>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminAddonsIdQueryKey>
  >({
    queryKey: getApiAdminAddonsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .addons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminAddonsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.addons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminAddonsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.addons>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminAddonsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiAdminAddonsIdMutationKey() {
  return ['api', '/api/admin/addons/{id}', 'PUT'] as const
}

export function getPutApiAdminAddonsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.addons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.addons>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.addons>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminAddonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.addons(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminAddonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.addons>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.addons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.addons>['put']>[1]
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
    const mutationDefaults = getPutApiAdminAddonsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminAddonsIdMutationKey() {
  return ['api', '/api/admin/addons/{id}', 'DELETE'] as const
}

export function getDeleteApiAdminAddonsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.addons>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.addons>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.addons>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminAddonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.addons(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminAddonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.addons>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.addons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.addons>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminAddonsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminAddonsIdEventsQueryKey(
  params: Parameters<typeof client.api.admin.addons>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.addons>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/addons/{id}/events', params, keyArgs] as const
}

export function getApiAdminAddonsIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.addons>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.addons>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminAddonsIdEventsQueryKey>
  >({
    queryKey: getApiAdminAddonsIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .addons(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminAddonsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.addons>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminAddonsIdEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.addons>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminAddonsIdEventsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminApiTokensQueryKey(
  options?: Parameters<(typeof client.api.admin)['api-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/api-tokens', keyArgs] as const
}

export function getApiAdminApiTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['api-tokens']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminApiTokensQueryKey>
  >({
    queryKey: getApiAdminApiTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['api-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminApiTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminApiTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['api-tokens']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminApiTokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminApiTokensMutationKey() {
  return ['api', '/api/admin/api-tokens', 'POST'] as const
}

export function getPostApiAdminApiTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['api-tokens']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['api-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminApiTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['api-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminApiTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['api-tokens']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['api-tokens']['post']>[1]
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
    const mutationDefaults = getPostApiAdminApiTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminApiTokensNameQueryKey(
  params: Parameters<(typeof client.api.admin)['api-tokens']>[0],
) {
  return ['api', '/api/admin/api-tokens/{name}', params] as const
}

export function getApiAdminApiTokensNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['api-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminApiTokensNameQueryKey>
  >({
    queryKey: getApiAdminApiTokensNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['api-tokens'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminApiTokensName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.admin)['api-tokens']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminApiTokensNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminApiTokensNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminApiTokensTokenMutationKey() {
  return ['api', '/api/admin/api-tokens/{token}', 'PUT'] as const
}

export function getPutApiAdminApiTokensTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['api-tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminApiTokensTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['api-tokens'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminApiTokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['api-tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>[1]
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
    const mutationDefaults = getPutApiAdminApiTokensTokenMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminApiTokensTokenMutationKey() {
  return ['api', '/api/admin/api-tokens/{token}', 'DELETE'] as const
}

export function getDeleteApiAdminApiTokensTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['api-tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminApiTokensTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['api-tokens'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminApiTokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['api-tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminApiTokensTokenMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminUserAdminInactiveQueryKey() {
  return ['api', '/api/admin/user-admin/inactive'] as const
}

export function getApiAdminUserAdminInactiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['user-admin']['inactive']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUserAdminInactiveQueryKey>
  >({
    queryKey: getApiAdminUserAdminInactiveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['user-admin'].inactive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUserAdminInactive<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUserAdminInactiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['user-admin']['inactive']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUserAdminInactiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminUserAdminInactiveDeleteMutationKey() {
  return ['api', '/api/admin/user-admin/inactive/delete', 'POST'] as const
}

export function getPostApiAdminUserAdminInactiveDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUserAdminInactiveDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['user-admin'].inactive.delete.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUserAdminInactiveDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.admin)['user-admin']['inactive']['delete']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.admin)['user-admin']['inactive']['delete']['post']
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
    const mutationDefaults = getPostApiAdminUserAdminInactiveDeleteMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminUserAdminInactiveDeleteMutationKey() {
  return ['api', '/api/admin/user-admin/inactive/delete', 'DELETE'] as const
}

export function getDeleteApiAdminUserAdminInactiveDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.admin)['user-admin']['inactive']['delete']['delete']>[0]
      options?: Parameters<
        (typeof client.api.admin)['user-admin']['inactive']['delete']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminUserAdminInactiveDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['user-admin'].inactive.delete.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminUserAdminInactiveDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.api.admin)['user-admin']['inactive']['delete']['delete']
            >[0]
            options?: Parameters<
              (typeof client.api.admin)['user-admin']['inactive']['delete']['delete']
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
    const mutationDefaults = getDeleteApiAdminUserAdminInactiveDeleteMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminUserAdminValidatePasswordMutationKey() {
  return ['api', '/api/admin/user-admin/validate-password', 'POST'] as const
}

export function getPostApiAdminUserAdminValidatePasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['user-admin']['validate-password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['validate-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['user-admin']['validate-password']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['user-admin']['validate-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUserAdminValidatePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['user-admin']['validate-password'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUserAdminValidatePassword<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['user-admin']['validate-password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.admin)['user-admin']['validate-password']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.admin)['user-admin']['validate-password']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.admin)['user-admin']['validate-password']['post']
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
    const mutationDefaults = getPostApiAdminUserAdminValidatePasswordMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminUserAdminIdChangePasswordMutationKey() {
  return ['api', '/api/admin/user-admin/{id}/change-password', 'POST'] as const
}

export function getPostApiAdminUserAdminIdChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['user-admin']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUserAdminIdChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['user-admin'](params)['change-password'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUserAdminIdChangePassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['user-admin']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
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
    const mutationDefaults = getPostApiAdminUserAdminIdChangePasswordMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminUserAdminResetPasswordMutationKey() {
  return ['api', '/api/admin/user-admin/reset-password', 'POST'] as const
}

export function getPostApiAdminUserAdminResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['user-admin']['reset-password']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['user-admin']['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUserAdminResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['user-admin']['reset-password'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUserAdminResetPassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['user-admin']['reset-password']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['user-admin']['reset-password']['post']>[0]
            options?: Parameters<
              (typeof client.api.admin)['user-admin']['reset-password']['post']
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
    const mutationDefaults = getPostApiAdminUserAdminResetPasswordMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminUserAdminQueryKey() {
  return ['api', '/api/admin/user-admin'] as const
}

export function getApiAdminUserAdminQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['user-admin']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUserAdminQueryKey>
  >({
    queryKey: getApiAdminUserAdminQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['user-admin'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUserAdmin<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUserAdminQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['user-admin']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUserAdminQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminUserAdminMutationKey() {
  return ['api', '/api/admin/user-admin', 'POST'] as const
}

export function getPostApiAdminUserAdminMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['user-admin']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['user-admin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminUserAdminMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['user-admin'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminUserAdmin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['user-admin']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['user-admin']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['user-admin']['post']>[1]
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
    const mutationDefaults = getPostApiAdminUserAdminMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminUserAdminSearchQueryKey(
  options?: Parameters<(typeof client.api.admin)['user-admin']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/user-admin/search', keyArgs] as const
}

export function getApiAdminUserAdminSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['user-admin']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUserAdminSearchQueryKey>
  >({
    queryKey: getApiAdminUserAdminSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['user-admin'].search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUserAdminSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUserAdminSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['user-admin']['search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUserAdminSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminUserAdminAccessQueryKey() {
  return ['api', '/api/admin/user-admin/access'] as const
}

export function getApiAdminUserAdminAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['user-admin']['access']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUserAdminAccessQueryKey>
  >({
    queryKey: getApiAdminUserAdminAccessQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['user-admin'].access.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUserAdminAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUserAdminAccessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['user-admin']['access']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUserAdminAccessQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminUserAdminAdminCountQueryKey() {
  return ['api', '/api/admin/user-admin/admin-count'] as const
}

export function getApiAdminUserAdminAdminCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['user-admin']['admin-count']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUserAdminAdminCountQueryKey>
  >({
    queryKey: getApiAdminUserAdminAdminCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['user-admin']['admin-count'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUserAdminAdminCount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUserAdminAdminCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['user-admin']['admin-count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminUserAdminAdminCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminUserAdminIdQueryKey(
  params: Parameters<(typeof client.api.admin)['user-admin']>[0],
) {
  return ['api', '/api/admin/user-admin/{id}', params] as const
}

export function getApiAdminUserAdminIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['user-admin']>[0],
  options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminUserAdminIdQueryKey>
  >({
    queryKey: getApiAdminUserAdminIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['user-admin'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminUserAdminId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.admin)['user-admin']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminUserAdminIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminUserAdminIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminUserAdminIdMutationKey() {
  return ['api', '/api/admin/user-admin/{id}', 'PUT'] as const
}

export function getPutApiAdminUserAdminIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['user-admin']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminUserAdminIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['user-admin'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminUserAdminId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['user-admin']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['put']>[1]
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
    const mutationDefaults = getPutApiAdminUserAdminIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminUserAdminIdMutationKey() {
  return ['api', '/api/admin/user-admin/{id}', 'DELETE'] as const
}

export function getDeleteApiAdminUserAdminIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['user-admin']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminUserAdminIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['user-admin'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminUserAdminId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['user-admin']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminUserAdminIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminUserAdminScimUsersMutationKey() {
  return ['api', '/api/admin/user-admin/scim-users', 'DELETE'] as const
}

export function getDeleteApiAdminUserAdminScimUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['scim-users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['scim-users']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.admin)['user-admin']['scim-users']['delete']>[0]
      options?: Parameters<(typeof client.api.admin)['user-admin']['scim-users']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminUserAdminScimUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['user-admin']['scim-users'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminUserAdminScimUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['scim-users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['user-admin']['scim-users']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.admin)['user-admin']['scim-users']['delete']>[0]
            options?: Parameters<(typeof client.api.admin)['user-admin']['scim-users']['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminUserAdminScimUsersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminFeedbackMutationKey() {
  return ['api', '/api/admin/feedback', 'POST'] as const
}

export function getPostApiAdminFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.feedback.post>[0]
      options?: Parameters<typeof client.api.admin.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.feedback.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.feedback.post>[0]
            options?: Parameters<typeof client.api.admin.feedback.post>[1]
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
    const mutationDefaults = getPostApiAdminFeedbackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiAdminFeedbackIdMutationKey() {
  return ['api', '/api/admin/feedback/{id}', 'PUT'] as const
}

export function getPutApiAdminFeedbackIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.feedback>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.feedback>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.feedback>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.feedback>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.feedback>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminFeedbackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.feedback(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminFeedbackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.feedback>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.feedback>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.feedback>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.feedback>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.feedback>['put']>[1]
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
    const mutationDefaults = getPutApiAdminFeedbackIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdOverviewQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/overview', params] as const
}

export function getApiAdminProjectsProjectIdOverviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['overview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdOverviewQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdOverviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdOverview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdOverviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['overview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdOverviewQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdDoraQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/dora', params] as const
}

export function getApiAdminProjectsProjectIdDoraQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['dora']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdDoraQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdDoraQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .dora.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdDora<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdDoraQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['dora']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdDoraQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdApplicationsQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/projects/{projectId}/applications', params, keyArgs] as const
}

export function getApiAdminProjectsProjectIdApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['applications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdApplicationsQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdApplicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .applications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['applications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdApplicationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdFlagCreatorsQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/flag-creators', params] as const
}

export function getApiAdminProjectsProjectIdFlagCreatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdFlagCreatorsQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdFlagCreatorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        ['flag-creators'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdFlagCreators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdFlagCreatorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdFlagCreatorsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdSdksOutdatedQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/sdks/outdated', params] as const
}

export function getApiAdminProjectsProjectIdSdksOutdatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdSdksOutdatedQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdSdksOutdatedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .sdks.outdated.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdSdksOutdated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdSdksOutdatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdSdksOutdatedQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentQueryKey
    >
  >({
    queryKey: getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/off',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['off']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['off']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['off']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['off']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .off.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOff<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['off']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['off']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['off']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['off']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffMutationOptions<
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

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/on',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['on']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['on']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['on']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['on']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .on.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['on']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['on']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['on']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['on']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnMutationOptions<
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

export function getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/bulk_features/environments/{environment}/on',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
        >['on']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
          >['on']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
        >['on']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
        >['on']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .bulk_features.environments(params2)
        .on.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
        >['on']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
                >['on']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
              >['on']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
              >['on']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnMutationOptions<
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

export function getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/bulk_features/environments/{environment}/off',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
        >['off']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
          >['off']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
        >['off']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
        >['off']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .bulk_features.environments(params2)
        .off.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOff<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
        >['off']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
                >['off']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
              >['off']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
              >['off']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffMutationOptions<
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

export function getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies',
    params,
    params2,
    params3,
  ] as const
}

export function getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesQueryKey
    >
  >({
    queryKey:
      getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .strategies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
      >['strategies']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .strategies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesMutationOptions<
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

export function getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
      >['strategies']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdQueryKey
    >
  >({
    queryKey:
      getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .strategies(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.api.admin.projects>['features']
                    >['environments']
                  >['strategies']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
    'PUT',
  ] as const
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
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
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .strategies(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.api.admin.projects>['features']
                    >['environments']
                  >['strategies']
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
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['put']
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
    const mutationDefaults =
      getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
    'DELETE',
  ] as const
}

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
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
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .strategies(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.api.admin.projects>['features']
                    >['environments']
                  >['strategies']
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
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['delete']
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
    const mutationDefaults =
      getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
    'PATCH',
  ] as const
}

export function getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .strategies(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.api.admin.projects>['features']
                    >['environments']
                  >['strategies']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['patch']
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
    const mutationDefaults =
      getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/set-sort-order',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['set-sort-order']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['set-sort-order']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['set-sort-order']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['set-sort-order']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .strategies['set-sort-order'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['set-sort-order']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']['set-sort-order']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']['set-sort-order']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']['set-sort-order']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderMutationOptions<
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

export function getApiAdminProjectsProjectIdFeaturesQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['features']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/projects/{projectId}/features', params, keyArgs] as const
}

export function getApiAdminProjectsProjectIdFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['features']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdFeaturesQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdFeaturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdFeatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['features']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdFeaturesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdFeaturesMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/features', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['features']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['features']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdFeaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).features.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeatures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['features']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['features']['post']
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdFeaturesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameCloneMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}/clone', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdFeaturesFeatureNameCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesFeatureNameClone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['clone']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameCloneMutationOptions<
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

export function getApiAdminProjectsProjectIdFeaturesFeatureNameQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}', params, params2] as const
}

export function getApiAdminProjectsProjectIdFeaturesFeatureNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdFeaturesFeatureNameQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdFeaturesFeatureNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdFeaturesFeatureName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdFeaturesFeatureNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdFeaturesFeatureNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}', 'PUT'] as const
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdFeaturesFeatureNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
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
    const mutationDefaults = getPutApiAdminProjectsProjectIdFeaturesFeatureNameMutationOptions<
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

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}', 'DELETE'] as const
}

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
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
    const mutationDefaults = getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameMutationOptions<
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

export function getPatchApiAdminProjectsProjectIdFeaturesFeatureNameMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}', 'PATCH'] as const
}

export function getPatchApiAdminProjectsProjectIdFeaturesFeatureNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAdminProjectsProjectIdFeaturesFeatureNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiAdminProjectsProjectIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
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
    const mutationDefaults = getPatchApiAdminProjectsProjectIdFeaturesFeatureNameMutationOptions<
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

export function getPostApiAdminProjectsProjectIdStaleMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/stale', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdStaleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['stale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['stale']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['stale']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['stale']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdStaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).stale.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdStale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['stale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['stale']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['stale']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['stale']['post']>[1]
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdStaleMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiAdminProjectsProjectIdTagsMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/tags', 'PUT'] as const
}

export function getPutApiAdminProjectsProjectIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['tags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['tags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['tags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).tags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['tags']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['tags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['tags']['put']>[1]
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
    const mutationDefaults = getPutApiAdminProjectsProjectIdTagsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdFeaturesChildDependenciesMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{child}/dependencies', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesChildDependenciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['dependencies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdFeaturesChildDependenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .dependencies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesChildDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['dependencies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['dependencies']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['dependencies']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdFeaturesChildDependenciesMutationOptions<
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

export function getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{child}/dependencies', 'DELETE'] as const
}

export function getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['dependencies']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['dependencies']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['dependencies']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['dependencies']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .dependencies.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdFeaturesChildDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['dependencies']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['dependencies']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['dependencies']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['dependencies']['delete']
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
    const mutationDefaults =
      getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesMutationOptions<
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

export function getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{child}/dependencies/{parent}',
    'DELETE',
  ] as const
}

export function getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .dependencies(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesParent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['dependencies']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
              >['delete']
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
    const mutationDefaults =
      getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentMutationOptions<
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

export function getApiAdminProjectsProjectIdFeaturesChildParentsQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{child}/parents',
    params,
    params2,
  ] as const
}

export function getApiAdminProjectsProjectIdFeaturesChildParentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdFeaturesChildParentsQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdFeaturesChildParentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .parents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdFeaturesChildParents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['parents']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdFeaturesChildParentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdFeaturesChildParentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdFeaturesParentParentVariantsQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{parent}/parent-variants',
    params,
    params2,
  ] as const
}

export function getApiAdminProjectsProjectIdFeaturesParentParentVariantsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['parent-variants']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['parent-variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parent-variants']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['parent-variants']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdFeaturesParentParentVariantsQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdFeaturesParentParentVariantsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        ['parent-variants'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdFeaturesParentParentVariants<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['parent-variants']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['parent-variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['parent-variants']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdFeaturesParentParentVariantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parent-variants']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdFeaturesParentParentVariantsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdDependenciesQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/dependencies', params] as const
}

export function getApiAdminProjectsProjectIdDependenciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdDependenciesQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdDependenciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .dependencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdDependencies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdDependenciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdDependenciesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdEnvironmentsMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/environments', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['environments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['environments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['environments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['environments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['environments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.projects>['environments']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.admin.projects>['environments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['environments']['post']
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdEnvironmentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminProjectsProjectIdEnvironmentsEnvironmentMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/environments/{environment}', 'DELETE'] as const
}

export function getDeleteApiAdminProjectsProjectIdEnvironmentsEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['environments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdEnvironmentsEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .environments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdEnvironmentsEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['environments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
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
    const mutationDefaults =
      getDeleteApiAdminProjectsProjectIdEnvironmentsEnvironmentMutationOptions<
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

export function getPostApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/environments/{environment}/default-strategy',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['environments']
        >['default-strategy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['environments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['environments']
          >['default-strategy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['environments']
        >['default-strategy']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['environments']
        >['default-strategy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .environments(params2)
        ['default-strategy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['environments']
        >['default-strategy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['environments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['environments']
                >['default-strategy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['environments']
              >['default-strategy']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['environments']
              >['default-strategy']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyMutationOptions<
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

export function getApiAdminProjectsProjectIdHealthReportQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/health-report', params] as const
}

export function getApiAdminProjectsProjectIdHealthReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['health-report']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdHealthReportQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdHealthReportQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        ['health-report'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdHealthReport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdHealthReportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['health-report']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdHealthReportQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/variants',
    params,
    params2,
    params3,
  ] as const
}

export function getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['variants']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsQueryKey
    >
  >({
    queryKey:
      getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['variants']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
      >['variants']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/variants',
    'PUT',
  ] as const
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .variants.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['variants']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['variants']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['variants']['put']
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
    const mutationDefaults =
      getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsMutationOptions<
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

export function getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/variants',
    'PATCH',
  ] as const
}

export function getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .environments(params3)
        .variants.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['variants']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['variants']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['variants']['patch']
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
    const mutationDefaults =
      getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsMutationOptions<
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

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/variants-batch',
    'PUT',
  ] as const
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['variants-batch']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['variants-batch']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['variants-batch']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['variants-batch']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        ['variants-batch'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['variants-batch']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['variants-batch']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['variants-batch']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['variants-batch']['put']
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
    const mutationDefaults =
      getPutApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchMutationOptions<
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

export function getApiAdminProjectsProjectIdApiTokensQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/api-tokens', params] as const
}

export function getApiAdminProjectsProjectIdApiTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdApiTokensQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdApiTokensQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        ['api-tokens'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdApiTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdApiTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdApiTokensQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdApiTokensMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/api-tokens', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdApiTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdApiTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        ['api-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdApiTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['api-tokens']['post']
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdApiTokensMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminProjectsProjectIdApiTokensTokenMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/api-tokens/{token}', 'DELETE'] as const
}

export function getDeleteApiAdminProjectsProjectIdApiTokensTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdApiTokensTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        ['api-tokens'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdApiTokensToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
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
    const mutationDefaults = getDeleteApiAdminProjectsProjectIdApiTokensTokenMutationOptions<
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

export function getPostApiAdminProjectsProjectIdDeleteMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/delete', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']['post']>[1]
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdDeleteMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdReviveMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/revive', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdReviveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['revive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['revive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['revive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['revive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdReviveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).revive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdRevive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['revive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['revive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['revive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['revive']['post']>[1]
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdReviveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdArchiveValidateMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/archive/validate', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdArchiveValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdArchiveValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .archive.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdArchiveValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdArchiveValidateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdArchiveMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/archive', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['archive']['post']>[1]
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdArchiveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdInsightsQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/insights', params] as const
}

export function getApiAdminProjectsProjectIdInsightsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['insights']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdInsightsQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdInsightsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .insights.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdInsights<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdInsightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['insights']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdInsightsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdStatusQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/status', params] as const
}

export function getApiAdminProjectsProjectIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdStatusQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/lifecycle',
    params,
    params2,
  ] as const
}

export function getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .lifecycle.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdFeaturesFeatureNameLifecycle<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['lifecycle']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/lifecycle/complete',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['lifecycle']['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['lifecycle']['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['lifecycle']['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['lifecycle']['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .lifecycle.complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['lifecycle']['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['lifecycle']['complete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['lifecycle']['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['lifecycle']['complete']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteMutationOptions<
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

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/lifecycle/uncomplete',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['lifecycle']['uncomplete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['lifecycle']['uncomplete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['lifecycle']['uncomplete']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['lifecycle']['uncomplete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .lifecycle.uncomplete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncomplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['lifecycle']['uncomplete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['lifecycle']['uncomplete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['lifecycle']['uncomplete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['lifecycle']['uncomplete']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteMutationOptions<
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

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameLinkMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}/link', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameLinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdFeaturesFeatureNameLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesFeatureNameLink<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdFeaturesFeatureNameLinkMutationOptions<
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

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/link/{linkId}',
    'PUT',
  ] as const
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .link(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
              >['put']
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
    const mutationDefaults =
      getPutApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdMutationOptions<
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

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/link/{linkId}',
    'DELETE',
  ] as const
}

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .link(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
              >['delete']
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
    const mutationDefaults =
      getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdMutationOptions<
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

export function getApiAdminProjectsProjectIdContextQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/projects/{projectId}/context', params, keyArgs] as const
}

export function getApiAdminProjectsProjectIdContextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdContextQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdContextQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .context.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdContext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdContextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdContextQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdContextMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/context', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdContextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['context']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdContextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).context.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdContext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['context']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['post']>[1]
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdContextMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdContextContextFieldQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/context/{contextField}', params, params2] as const
}

export function getApiAdminProjectsProjectIdContextContextFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdContextContextFieldQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdContextContextFieldQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .context(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdContextContextField<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdContextContextFieldQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdContextContextFieldQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminProjectsProjectIdContextContextFieldMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/context/{contextField}', 'PUT'] as const
}

export function getPutApiAdminProjectsProjectIdContextContextFieldMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdContextContextFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .context(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdContextContextField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']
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
    const mutationDefaults = getPutApiAdminProjectsProjectIdContextContextFieldMutationOptions<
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

export function getDeleteApiAdminProjectsProjectIdContextContextFieldMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/context/{contextField}', 'DELETE'] as const
}

export function getDeleteApiAdminProjectsProjectIdContextContextFieldMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdContextContextFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .context(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdContextContextField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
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
    const mutationDefaults = getDeleteApiAdminProjectsProjectIdContextContextFieldMutationOptions<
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

export function getApiAdminProjectsProjectIdContextContextFieldStrategiesQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/context/{contextField}/strategies',
    params,
    params2,
  ] as const
}

export function getApiAdminProjectsProjectIdContextContextFieldStrategiesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdContextContextFieldStrategiesQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdContextContextFieldStrategiesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .context(params2)
        .strategies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdContextContextFieldStrategies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['context']
                >['strategies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdContextContextFieldStrategiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdContextContextFieldStrategiesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdContextContextFieldLegalValuesMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/context/{contextField}/legal-values',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdContextContextFieldLegalValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['context']
          >['legal-values']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdContextContextFieldLegalValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .context(params2)
        ['legal-values'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdContextContextFieldLegalValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['context']
                >['legal-values']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['context']
              >['legal-values']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['context']
              >['legal-values']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdContextContextFieldLegalValuesMutationOptions<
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

export function getDeleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/context/{contextField}/legal-values/{legalValue}',
    'DELETE',
  ] as const
}

export function getDeleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .context(params2)
        ['legal-values'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['context']
                  >['legal-values']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
              >['delete']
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
    const mutationDefaults =
      getDeleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueMutationOptions<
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

export function getPostApiAdminProjectsProjectIdContextValidateMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/context/validate', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdContextValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['context']['validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']['validate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdContextValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .context.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdContextValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['context']['validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdContextValidateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminProjectsProjectIdAddonsQueryKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/addons', params] as const
}

export function getApiAdminProjectsProjectIdAddonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminProjectsProjectIdAddonsQueryKey>
  >({
    queryKey: getApiAdminProjectsProjectIdAddonsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminProjectsProjectIdAddons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminProjectsProjectIdAddonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminProjectsProjectIdAddonsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdAddonsMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/addons', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['post']>[1]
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdAddonsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiAdminProjectsProjectIdAddonsIdMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/addons/{id}', 'PUT'] as const
}

export function getPutApiAdminProjectsProjectIdAddonsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['addons']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminProjectsProjectIdAddonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .addons(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminProjectsProjectIdAddonsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['addons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']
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
    const mutationDefaults = getPutApiAdminProjectsProjectIdAddonsIdMutationOptions<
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

export function getApiAdminLifecycleCountQueryKey() {
  return ['api', '/api/admin/lifecycle/count'] as const
}

export function getApiAdminLifecycleCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.lifecycle.count.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminLifecycleCountQueryKey>
  >({
    queryKey: getApiAdminLifecycleCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.lifecycle.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminLifecycleCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminLifecycleCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.lifecycle.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminLifecycleCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminPersonalDashboardQueryKey() {
  return ['api', '/api/admin/personal-dashboard'] as const
}

export function getApiAdminPersonalDashboardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['personal-dashboard']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminPersonalDashboardQueryKey>
  >({
    queryKey: getApiAdminPersonalDashboardQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['personal-dashboard'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminPersonalDashboard<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminPersonalDashboardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['personal-dashboard']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminPersonalDashboardQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminPersonalDashboardProjectIdQueryKey(
  params: Parameters<(typeof client.api.admin)['personal-dashboard']>[0],
) {
  return ['api', '/api/admin/personal-dashboard/{projectId}', params] as const
}

export function getApiAdminPersonalDashboardProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['personal-dashboard']>[0],
  options?: Parameters<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminPersonalDashboardProjectIdQueryKey>
  >({
    queryKey: getApiAdminPersonalDashboardProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['personal-dashboard'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminPersonalDashboardProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.admin)['personal-dashboard']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminPersonalDashboardProjectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminPersonalDashboardProjectIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminEnvironmentsQueryKey() {
  return ['api', '/api/admin/environments'] as const
}

export function getApiAdminEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.environments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.environments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.environments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.environments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminEnvironmentsQueryKey>
  >({
    queryKey: getApiAdminEnvironmentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.environments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminEnvironments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.environments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.environments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.environments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminEnvironmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.environments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminEnvironmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminEnvironmentsNameQueryKey(
  params: Parameters<typeof client.api.admin.environments>[0],
) {
  return ['api', '/api/admin/environments/{name}', params] as const
}

export function getApiAdminEnvironmentsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.environments>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.environments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminEnvironmentsNameQueryKey>
  >({
    queryKey: getApiAdminEnvironmentsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .environments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminEnvironmentsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.environments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminEnvironmentsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.environments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminEnvironmentsNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminEnvironmentsProjectProjectIdQueryKey(
  params: Parameters<typeof client.api.admin.environments.project>[0],
) {
  return ['api', '/api/admin/environments/project/{projectId}', params] as const
}

export function getApiAdminEnvironmentsProjectProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.environments.project>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.environments.project>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminEnvironmentsProjectProjectIdQueryKey>
  >({
    queryKey: getApiAdminEnvironmentsProjectProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.environments
        .project(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminEnvironmentsProjectProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.environments.project>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminEnvironmentsProjectProjectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.environments.project>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminEnvironmentsProjectProjectIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminEnvironmentsSortOrderMutationKey() {
  return ['api', '/api/admin/environments/sort-order', 'PUT'] as const
}

export function getPutApiAdminEnvironmentsSortOrderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.environments)['sort-order']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.environments)['sort-order']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin.environments)['sort-order']['put']>[0]
      options?: Parameters<(typeof client.api.admin.environments)['sort-order']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminEnvironmentsSortOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.environments['sort-order'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminEnvironmentsSortOrder<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.environments)['sort-order']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin.environments)['sort-order']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin.environments)['sort-order']['put']>[0]
            options?: Parameters<(typeof client.api.admin.environments)['sort-order']['put']>[1]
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
    const mutationDefaults = getPutApiAdminEnvironmentsSortOrderMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminEnvironmentsNameOnMutationKey() {
  return ['api', '/api/admin/environments/{name}/on', 'POST'] as const
}

export function getPostApiAdminEnvironmentsNameOnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['on']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['on']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.environments>['on']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.environments>['on']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminEnvironmentsNameOnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.environments(params).on.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminEnvironmentsNameOn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['on']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.environments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['on']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.environments>['on']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.environments>['on']['post']>[1]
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
    const mutationDefaults = getPostApiAdminEnvironmentsNameOnMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminEnvironmentsNameOffMutationKey() {
  return ['api', '/api/admin/environments/{name}/off', 'POST'] as const
}

export function getPostApiAdminEnvironmentsNameOffMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['off']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['off']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.environments>['off']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.environments>['off']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminEnvironmentsNameOffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.environments(params).off.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminEnvironmentsNameOff<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['off']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.environments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['off']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.environments>['off']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.environments>['off']['post']>[1]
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
    const mutationDefaults = getPostApiAdminEnvironmentsNameOffMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminSplashIdMutationKey() {
  return ['api', '/api/admin/splash/{id}', 'POST'] as const
}

export function getPostApiAdminSplashIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.splash>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.splash>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.splash>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.splash>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.splash>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminSplashIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.splash(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminSplashId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.splash>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.splash>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.splash>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.splash>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.splash>['post']>[1]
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
    const mutationDefaults = getPostApiAdminSplashIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminConstraintsValidateMutationKey() {
  return ['api', '/api/admin/constraints/validate', 'POST'] as const
}

export function getPostApiAdminConstraintsValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.constraints.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.constraints.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.constraints.validate.post>[0]
      options?: Parameters<typeof client.api.admin.constraints.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminConstraintsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.constraints.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminConstraintsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.constraints.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.constraints.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.constraints.validate.post>[0]
            options?: Parameters<typeof client.api.admin.constraints.validate.post>[1]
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
    const mutationDefaults = getPostApiAdminConstraintsValidateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminInviteLinkTokensQueryKey() {
  return ['api', '/api/admin/invite-link/tokens'] as const
}

export function getApiAdminInviteLinkTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['invite-link']['tokens']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminInviteLinkTokensQueryKey>
  >({
    queryKey: getApiAdminInviteLinkTokensQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['invite-link'].tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminInviteLinkTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminInviteLinkTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['invite-link']['tokens']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminInviteLinkTokensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminInviteLinkTokensMutationKey() {
  return ['api', '/api/admin/invite-link/tokens', 'POST'] as const
}

export function getPostApiAdminInviteLinkTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['invite-link']['tokens']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['invite-link']['tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminInviteLinkTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['invite-link'].tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminInviteLinkTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['invite-link']['tokens']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['invite-link']['tokens']['post']>[1]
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
    const mutationDefaults = getPostApiAdminInviteLinkTokensMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminInviteLinkTokensTokenQueryKey(
  params: Parameters<(typeof client.api.admin)['invite-link']['tokens']>[0],
) {
  return ['api', '/api/admin/invite-link/tokens/{token}', params] as const
}

export function getApiAdminInviteLinkTokensTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['invite-link']['tokens']>[0],
  options?: Parameters<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminInviteLinkTokensTokenQueryKey>
  >({
    queryKey: getApiAdminInviteLinkTokensTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['invite-link']
        .tokens(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminInviteLinkTokensToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.admin)['invite-link']['tokens']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminInviteLinkTokensTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminInviteLinkTokensTokenQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminInviteLinkTokensTokenMutationKey() {
  return ['api', '/api/admin/invite-link/tokens/{token}', 'PUT'] as const
}

export function getPutApiAdminInviteLinkTokensTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.admin)['invite-link']['tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminInviteLinkTokensTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['invite-link']
        .tokens(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminInviteLinkTokensToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.admin)['invite-link']['tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']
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
    const mutationDefaults = getPutApiAdminInviteLinkTokensTokenMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminInstanceAdminStatisticsCsvQueryKey() {
  return ['api', '/api/admin/instance-admin/statistics/csv'] as const
}

export function getApiAdminInstanceAdminStatisticsCsvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminInstanceAdminStatisticsCsvQueryKey>
  >({
    queryKey: getApiAdminInstanceAdminStatisticsCsvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['instance-admin'].statistics.csv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminInstanceAdminStatisticsCsv<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminInstanceAdminStatisticsCsvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminInstanceAdminStatisticsCsvQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminInstanceAdminStatisticsQueryKey() {
  return ['api', '/api/admin/instance-admin/statistics'] as const
}

export function getApiAdminInstanceAdminStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['instance-admin']['statistics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminInstanceAdminStatisticsQueryKey>
  >({
    queryKey: getApiAdminInstanceAdminStatisticsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['instance-admin'].statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminInstanceAdminStatistics<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminInstanceAdminStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['instance-admin']['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminInstanceAdminStatisticsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/favorites',
    'POST',
  ] as const
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .favorites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFeaturesFeatureNameFavorites<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['favorites']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['favorites']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['favorites']['post']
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
    const mutationDefaults =
      getPostApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesMutationOptions<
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

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesMutationKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/favorites',
    'DELETE',
  ] as const
}

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['favorites']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .features(params2)
        .favorites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdFeaturesFeatureNameFavorites<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.admin.projects>['features']
                >['favorites']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['favorites']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['favorites']['delete']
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
    const mutationDefaults =
      getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesMutationOptions<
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

export function getPostApiAdminProjectsProjectIdFavoritesMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/favorites', 'POST'] as const
}

export function getPostApiAdminProjectsProjectIdFavoritesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminProjectsProjectIdFavoritesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.projects(params).favorites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminProjectsProjectIdFavorites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['favorites']['post']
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
    const mutationDefaults = getPostApiAdminProjectsProjectIdFavoritesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminProjectsProjectIdFavoritesMutationKey() {
  return ['api', '/api/admin/projects/{projectId}/favorites', 'DELETE'] as const
}

export function getDeleteApiAdminProjectsProjectIdFavoritesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminProjectsProjectIdFavoritesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin
        .projects(params)
        .favorites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminProjectsProjectIdFavorites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.admin.projects>['favorites']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['favorites']['delete']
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
    const mutationDefaults = getDeleteApiAdminProjectsProjectIdFavoritesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAdminSegmentsValidateMutationKey() {
  return ['api', '/api/admin/segments/validate', 'POST'] as const
}

export function getPostApiAdminSegmentsValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.segments.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.segments.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.segments.validate.post>[0]
      options?: Parameters<typeof client.api.admin.segments.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminSegmentsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.segments.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminSegmentsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.segments.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.segments.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.segments.validate.post>[0]
            options?: Parameters<typeof client.api.admin.segments.validate.post>[1]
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
    const mutationDefaults = getPostApiAdminSegmentsValidateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminSegmentsStrategiesStrategyIdQueryKey(
  params: Parameters<typeof client.api.admin.segments.strategies>[0],
) {
  return ['api', '/api/admin/segments/strategies/{strategyId}', params] as const
}

export function getApiAdminSegmentsStrategiesStrategyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments.strategies>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.segments.strategies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminSegmentsStrategiesStrategyIdQueryKey>
  >({
    queryKey: getApiAdminSegmentsStrategiesStrategyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.segments
        .strategies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminSegmentsStrategiesStrategyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.segments.strategies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminSegmentsStrategiesStrategyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.segments.strategies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminSegmentsStrategiesStrategyIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAdminSegmentsStrategiesMutationKey() {
  return ['api', '/api/admin/segments/strategies', 'POST'] as const
}

export function getPostApiAdminSegmentsStrategiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.segments.strategies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.segments.strategies.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.segments.strategies.post>[0]
      options?: Parameters<typeof client.api.admin.segments.strategies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminSegmentsStrategiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.segments.strategies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminSegmentsStrategies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.segments.strategies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.segments.strategies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.segments.strategies.post>[0]
            options?: Parameters<typeof client.api.admin.segments.strategies.post>[1]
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
    const mutationDefaults = getPostApiAdminSegmentsStrategiesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminSegmentsIdStrategiesQueryKey(
  params: Parameters<typeof client.api.admin.segments>[0],
) {
  return ['api', '/api/admin/segments/{id}/strategies', params] as const
}

export function getApiAdminSegmentsIdStrategiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.segments>['strategies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminSegmentsIdStrategiesQueryKey>
  >({
    queryKey: getApiAdminSegmentsIdStrategiesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .segments(params)
        .strategies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminSegmentsIdStrategies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.segments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminSegmentsIdStrategiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.segments>['strategies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminSegmentsIdStrategiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAdminSegmentsIdQueryKey(
  params: Parameters<typeof client.api.admin.segments>[0],
) {
  return ['api', '/api/admin/segments/{id}', params] as const
}

export function getApiAdminSegmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.segments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminSegmentsIdQueryKey>
  >({
    queryKey: getApiAdminSegmentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin
        .segments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminSegmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.admin.segments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminSegmentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.admin.segments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAdminSegmentsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiAdminSegmentsIdMutationKey() {
  return ['api', '/api/admin/segments/{id}', 'PUT'] as const
}

export function getPutApiAdminSegmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.admin.segments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.segments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAdminSegmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.segments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAdminSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.segments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.admin.segments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.segments>['put']>[1]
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
    const mutationDefaults = getPutApiAdminSegmentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAdminSegmentsIdMutationKey() {
  return ['api', '/api/admin/segments/{id}', 'DELETE'] as const
}

export function getDeleteApiAdminSegmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.admin.segments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.admin.segments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.admin.segments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAdminSegmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.segments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAdminSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.admin.segments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.admin.segments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.segments>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAdminSegmentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminSegmentsQueryKey() {
  return ['api', '/api/admin/segments'] as const
}

export function getApiAdminSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.segments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.segments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.segments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminSegmentsQueryKey>
  >({
    queryKey: getApiAdminSegmentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.segments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.segments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminSegmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.segments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminSegmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminSegmentsMutationKey() {
  return ['api', '/api/admin/segments', 'POST'] as const
}

export function getPostApiAdminSegmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.segments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.segments.post>[0]
      options?: Parameters<typeof client.api.admin.segments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminSegmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.segments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.segments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.segments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.segments.post>[0]
            options?: Parameters<typeof client.api.admin.segments.post>[1]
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
    const mutationDefaults = getPostApiAdminSegmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminMaintenanceQueryKey() {
  return ['api', '/api/admin/maintenance'] as const
}

export function getApiAdminMaintenanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.maintenance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.maintenance.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.maintenance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.maintenance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminMaintenanceQueryKey>
  >({
    queryKey: getApiAdminMaintenanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.maintenance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminMaintenance<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.maintenance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.maintenance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.maintenance.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminMaintenanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.maintenance.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminMaintenanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminMaintenanceMutationKey() {
  return ['api', '/api/admin/maintenance', 'POST'] as const
}

export function getPostApiAdminMaintenanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.maintenance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.admin.maintenance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.admin.maintenance.post>[0]
      options?: Parameters<typeof client.api.admin.maintenance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminMaintenanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin.maintenance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminMaintenance<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.maintenance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.maintenance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.admin.maintenance.post>[0]
            options?: Parameters<typeof client.api.admin.maintenance.post>[1]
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
    const mutationDefaults = getPostApiAdminMaintenanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAdminTelemetrySettingsQueryKey() {
  return ['api', '/api/admin/telemetry/settings'] as const
}

export function getApiAdminTelemetrySettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.admin.telemetry.settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminTelemetrySettingsQueryKey>
  >({
    queryKey: getApiAdminTelemetrySettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.telemetry.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminTelemetrySettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminTelemetrySettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.telemetry.settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminTelemetrySettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminSearchFeaturesQueryKey(
  options?: Parameters<typeof client.api.admin.search.features.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/search/features', keyArgs] as const
}

export function getApiAdminSearchFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.search.features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.search.features.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.search.features.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.search.features.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminSearchFeaturesQueryKey>
  >({
    queryKey: getApiAdminSearchFeaturesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.search.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminSearchFeatures<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.search.features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.search.features.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.search.features.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminSearchFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.search.features.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminSearchFeaturesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminSearchEventsQueryKey(
  options?: Parameters<typeof client.api.admin.search.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/search/events', keyArgs] as const
}

export function getApiAdminSearchEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.search.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.search.events.get>>['error'], null>,
>(options?: Parameters<typeof client.api.admin.search.events.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.search.events.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminSearchEventsQueryKey>
  >({
    queryKey: getApiAdminSearchEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin.search.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminSearchEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.admin.search.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.search.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.admin.search.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminSearchEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.admin.search.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminSearchEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAdminFlagCreatorsQueryKey(
  options?: Parameters<(typeof client.api.admin)['flag-creators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/flag-creators', keyArgs] as const
}

export function getApiAdminFlagCreatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.admin)['flag-creators']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAdminFlagCreatorsQueryKey>
  >({
    queryKey: getApiAdminFlagCreatorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.admin['flag-creators'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAdminFlagCreators<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAdminFlagCreatorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.admin)['flag-creators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAdminFlagCreatorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAdminRecordUiErrorMutationKey() {
  return ['api', '/api/admin/record-ui-error', 'POST'] as const
}

export function getPostApiAdminRecordUiErrorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['record-ui-error']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['record-ui-error']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.admin)['record-ui-error']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['record-ui-error']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAdminRecordUiErrorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.admin['record-ui-error'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAdminRecordUiError<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['record-ui-error']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.admin)['record-ui-error']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.admin)['record-ui-error']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['record-ui-error']['post']>[1]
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
    const mutationDefaults = getPostApiAdminRecordUiErrorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiClientFeaturesFeatureNameQueryKey(
  params: Parameters<typeof client.api.client.features>[0],
) {
  return ['api', '/api/client/features/{featureName}', params] as const
}

export function getApiClientFeaturesFeatureNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.client.features>[0],
  options?: Parameters<ReturnType<typeof client.api.client.features>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClientFeaturesFeatureNameQueryKey>
  >({
    queryKey: getApiClientFeaturesFeatureNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.client
        .features(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiClientFeaturesFeatureName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.client.features>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClientFeaturesFeatureNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.client.features>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClientFeaturesFeatureNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiClientFeaturesQueryKey() {
  return ['api', '/api/client/features'] as const
}

export function getApiClientFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.client.features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.features.get>>['error'], null>,
>(options?: Parameters<typeof client.api.client.features.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.client.features.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiClientFeaturesQueryKey>
  >({
    queryKey: getApiClientFeaturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.client.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiClientFeatures<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.client.features.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.features.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.client.features.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiClientFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.client.features.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClientFeaturesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiClientMetricsMutationKey() {
  return ['api', '/api/client/metrics', 'POST'] as const
}

export function getPostApiClientMetricsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.metrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.client.metrics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.client.metrics.post>[0]
      options?: Parameters<typeof client.api.client.metrics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClientMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.client.metrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiClientMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.metrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.client.metrics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.client.metrics.post>[0]
            options?: Parameters<typeof client.api.client.metrics.post>[1]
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
    const mutationDefaults = getPostApiClientMetricsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiClientMetricsBulkMutationKey() {
  return ['api', '/api/client/metrics/bulk', 'POST'] as const
}

export function getPostApiClientMetricsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.metrics.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.client.metrics.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.client.metrics.bulk.post>[0]
      options?: Parameters<typeof client.api.client.metrics.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClientMetricsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.client.metrics.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiClientMetricsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.metrics.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.client.metrics.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.client.metrics.bulk.post>[0]
            options?: Parameters<typeof client.api.client.metrics.bulk.post>[1]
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
    const mutationDefaults = getPostApiClientMetricsBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiClientRegisterMutationKey() {
  return ['api', '/api/client/register', 'POST'] as const
}

export function getPostApiClientRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.client.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.client.register.post>[0]
      options?: Parameters<typeof client.api.client.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClientRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.client.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiClientRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.client.register.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.client.register.post>[0]
            options?: Parameters<typeof client.api.client.register.post>[1]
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
    const mutationDefaults = getPostApiClientRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiFrontendQueryKey() {
  return ['api', '/api/frontend'] as const
}

export function getApiFrontendQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.frontend.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.frontend.get>>['error'], null>,
>(options?: Parameters<typeof client.api.frontend.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.frontend.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFrontendQueryKey>
  >({
    queryKey: getApiFrontendQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.frontend.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiFrontend<
  TData = Extract<Awaited<ReturnType<typeof client.api.frontend.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.frontend.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.frontend.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiFrontendQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.frontend.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFrontendQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiFrontendMutationKey() {
  return ['api', '/api/frontend', 'POST'] as const
}

export function getPostApiFrontendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.frontend.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.frontend.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.frontend.post>[0]
      options?: Parameters<typeof client.api.frontend.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFrontendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.frontend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiFrontend<
  TError = Exclude<Awaited<ReturnType<typeof client.api.frontend.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.frontend.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.frontend.post>[0]
            options?: Parameters<typeof client.api.frontend.post>[1]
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
    const mutationDefaults = getPostApiFrontendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiFrontendClientMetricsMutationKey() {
  return ['api', '/api/frontend/client/metrics', 'POST'] as const
}

export function getPostApiFrontendClientMetricsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.frontend.client.metrics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.frontend.client.metrics.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.frontend.client.metrics.post>[0]
      options?: Parameters<typeof client.api.frontend.client.metrics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFrontendClientMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.frontend.client.metrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiFrontendClientMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.frontend.client.metrics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.frontend.client.metrics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.frontend.client.metrics.post>[0]
            options?: Parameters<typeof client.api.frontend.client.metrics.post>[1]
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
    const mutationDefaults = getPostApiFrontendClientMetricsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiFrontendClientRegisterMutationKey() {
  return ['api', '/api/frontend/client/register', 'POST'] as const
}

export function getPostApiFrontendClientRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.frontend.client.register.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.frontend.client.register.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.frontend.client.register.post>[0]
      options?: Parameters<typeof client.api.frontend.client.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFrontendClientRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.frontend.client.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiFrontendClientRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.frontend.client.register.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.frontend.client.register.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.frontend.client.register.post>[0]
            options?: Parameters<typeof client.api.frontend.client.register.post>[1]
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
    const mutationDefaults = getPostApiFrontendClientRegisterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEdgeValidateMutationKey() {
  return ['edge', '/edge/validate', 'POST'] as const
}

export function getPostEdgeValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.edge.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.edge.validate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.edge.validate.post>[0]
      options?: Parameters<typeof client.edge.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEdgeValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.edge.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.edge.validate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.edge.validate.post>[0]
            options?: Parameters<typeof client.edge.validate.post>[1]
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
    const mutationDefaults = getPostEdgeValidateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEdgeIssueTokenMutationKey() {
  return ['edge', '/edge/issue-token', 'POST'] as const
}

export function getPostEdgeIssueTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.edge)['issue-token']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.edge)['issue-token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.edge)['issue-token']['post']>[0]
      options?: Parameters<(typeof client.edge)['issue-token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeIssueTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge['issue-token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEdgeIssueToken<
  TError = Exclude<Awaited<ReturnType<(typeof client.edge)['issue-token']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.edge)['issue-token']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.edge)['issue-token']['post']>[0]
            options?: Parameters<(typeof client.edge)['issue-token']['post']>[1]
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
    const mutationDefaults = getPostEdgeIssueTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
