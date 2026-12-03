import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAuthKey() {
  return ['auth'] as const
}

export function getBackupKey() {
  return ['backup'] as const
}

export function getCustomTemplatesKey() {
  return ['custom_templates'] as const
}

export function getDockerKey() {
  return ['docker'] as const
}

export function getEdgeGroupsKey() {
  return ['edge_groups'] as const
}

export function getEdgeJobsKey() {
  return ['edge_jobs'] as const
}

export function getEdgeStacksKey() {
  return ['edge_stacks'] as const
}

export function getEndpointGroupsKey() {
  return ['endpoint_groups'] as const
}

export function getEndpointsKey() {
  return ['endpoints'] as const
}

export function getGitopsKey() {
  return ['gitops'] as const
}

export function getKubernetesKey() {
  return ['kubernetes'] as const
}

export function getLdapKey() {
  return ['ldap'] as const
}

export function getMotdKey() {
  return ['motd'] as const
}

export function getRegistriesKey() {
  return ['registries'] as const
}

export function getResourceControlsKey() {
  return ['resource_controls'] as const
}

export function getRestoreKey() {
  return ['restore'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSslKey() {
  return ['ssl'] as const
}

export function getStacksKey() {
  return ['stacks'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTeamMembershipsKey() {
  return ['team_memberships'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getUploadKey() {
  return ['upload'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWebsocketKey() {
  return ['websocket'] as const
}

export function getPostAuthMutationKey() {
  return ['auth', '/auth', 'POST'] as const
}

export function getPostAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.post>[0]
      options?: Parameters<typeof client.auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.post>[0]
            options?: Parameters<typeof client.auth.post>[1]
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
    const mutationDefaults = getPostAuthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthLogoutMutationKey() {
  return ['auth', '/auth/logout', 'POST'] as const
}

export function getPostAuthLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.logout.post>[0]
      options?: Parameters<typeof client.auth.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.logout.post>[0]
            options?: Parameters<typeof client.auth.logout.post>[1]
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
    const mutationDefaults = getPostAuthLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthOauthValidateMutationKey() {
  return ['auth', '/auth/oauth/validate', 'POST'] as const
}

export function getPostAuthOauthValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.oauth.validate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.oauth.validate.post>[0]
      options?: Parameters<typeof client.auth.oauth.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthOauthValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.oauth.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthOauthValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.auth.oauth.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.auth.oauth.validate.post>[0]
            options?: Parameters<typeof client.auth.oauth.validate.post>[1]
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
    const mutationDefaults = getPostAuthOauthValidateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBackupMutationKey() {
  return ['backup', '/backup', 'POST'] as const
}

export function getPostBackupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.backup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.backup.post>[0]
      options?: Parameters<typeof client.backup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBackup<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.backup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.backup.post>[0]
            options?: Parameters<typeof client.backup.post>[1]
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
    const mutationDefaults = getPostBackupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCustomTemplatesQueryKey(
  options: Parameters<typeof client.custom_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_templates', '/custom_templates', keyArgs] as const
}

export function getCustomTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_templates.get>>['error'], null>,
>(options: Parameters<typeof client.custom_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomTemplatesQueryKey>
  >({
    queryKey: getCustomTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.custom_templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCustomTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_templates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCustomTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.custom_templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCustomTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCustomTemplatesIdQueryKey(
  params: Parameters<typeof client.custom_templates>[0],
) {
  return ['custom_templates', '/custom_templates/{id}', params] as const
}

export function getCustomTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_templates>[0],
  options?: Parameters<ReturnType<typeof client.custom_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomTemplatesIdQueryKey>
  >({
    queryKey: getCustomTemplatesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .custom_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.custom_templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomTemplatesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_templates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCustomTemplatesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutCustomTemplatesIdMutationKey() {
  return ['custom_templates', '/custom_templates/{id}', 'PUT'] as const
}

export function getPutCustomTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom_templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.custom_templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.custom_templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_templates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCustomTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.custom_templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_templates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.custom_templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.custom_templates>['put']>[1]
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
    const mutationDefaults = getPutCustomTemplatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteCustomTemplatesIdMutationKey() {
  return ['custom_templates', '/custom_templates/{id}', 'DELETE'] as const
}

export function getDeleteCustomTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom_templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.custom_templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.custom_templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_templates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCustomTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.custom_templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.custom_templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.custom_templates>['delete']>[1]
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
    const mutationDefaults = getDeleteCustomTemplatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCustomTemplatesIdFileQueryKey(
  params: Parameters<typeof client.custom_templates>[0],
) {
  return ['custom_templates', '/custom_templates/{id}/file', params] as const
}

export function getCustomTemplatesIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_templates>[0],
  options?: Parameters<ReturnType<typeof client.custom_templates>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomTemplatesIdFileQueryKey>
  >({
    queryKey: getCustomTemplatesIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .custom_templates(params)
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCustomTemplatesIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.custom_templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomTemplatesIdFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_templates>['file']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCustomTemplatesIdFileQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutCustomTemplatesIdGitFetchMutationKey() {
  return ['custom_templates', '/custom_templates/{id}/git_fetch', 'PUT'] as const
}

export function getPutCustomTemplatesIdGitFetchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['git_fetch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.custom_templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.custom_templates>['git_fetch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.custom_templates>['git_fetch']['put']>[0]
      options?: Parameters<ReturnType<typeof client.custom_templates>['git_fetch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomTemplatesIdGitFetchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_templates(params).git_fetch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCustomTemplatesIdGitFetch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['git_fetch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.custom_templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_templates>['git_fetch']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.custom_templates>['git_fetch']['put']>[0]
            options?: Parameters<ReturnType<typeof client.custom_templates>['git_fetch']['put']>[1]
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
    const mutationDefaults = getPutCustomTemplatesIdGitFetchMutationOptions<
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

export function getPostCustomTemplatesCreateFileMutationKey() {
  return ['custom_templates', '/custom_templates/create/file', 'POST'] as const
}

export function getPostCustomTemplatesCreateFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.file.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.custom_templates.create.file.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.custom_templates.create.file.post>[0]
      options?: Parameters<typeof client.custom_templates.create.file.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomTemplatesCreateFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_templates.create.file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCustomTemplatesCreateFile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.file.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.custom_templates.create.file.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.custom_templates.create.file.post>[0]
            options?: Parameters<typeof client.custom_templates.create.file.post>[1]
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
    const mutationDefaults = getPostCustomTemplatesCreateFileMutationOptions<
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

export function getPostCustomTemplatesCreateRepositoryMutationKey() {
  return ['custom_templates', '/custom_templates/create/repository', 'POST'] as const
}

export function getPostCustomTemplatesCreateRepositoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.custom_templates.create.repository.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.custom_templates.create.repository.post>[0]
      options?: Parameters<typeof client.custom_templates.create.repository.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomTemplatesCreateRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_templates.create.repository.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCustomTemplatesCreateRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.custom_templates.create.repository.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.custom_templates.create.repository.post>[0]
            options?: Parameters<typeof client.custom_templates.create.repository.post>[1]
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
    const mutationDefaults = getPostCustomTemplatesCreateRepositoryMutationOptions<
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

export function getPostCustomTemplatesCreateStringMutationKey() {
  return ['custom_templates', '/custom_templates/create/string', 'POST'] as const
}

export function getPostCustomTemplatesCreateStringMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.custom_templates.create.string.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.custom_templates.create.string.post>[0]
      options?: Parameters<typeof client.custom_templates.create.string.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomTemplatesCreateStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_templates.create.string.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCustomTemplatesCreateString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.custom_templates.create.string.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.custom_templates.create.string.post>[0]
            options?: Parameters<typeof client.custom_templates.create.string.post>[1]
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
    const mutationDefaults = getPostCustomTemplatesCreateStringMutationOptions<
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

export function getDockerEnvironmentIdContainersContainerIdGpusQueryKey(
  params: Parameters<typeof client.docker>[0],
  params2: Parameters<ReturnType<typeof client.docker>['containers']>[0],
) {
  return [
    'docker',
    '/docker/{environmentId}/containers/{containerId}/gpus',
    params,
    params2,
  ] as const
}

export function getDockerEnvironmentIdContainersContainerIdGpusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.docker>[0],
  params2: Parameters<ReturnType<typeof client.docker>['containers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDockerEnvironmentIdContainersContainerIdGpusQueryKey>
  >({
    queryKey: getDockerEnvironmentIdContainersContainerIdGpusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .docker(params)
        .containers(params2)
        .gpus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDockerEnvironmentIdContainersContainerIdGpus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.docker>[0],
  params2: () => Parameters<ReturnType<typeof client.docker>['containers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDockerEnvironmentIdContainersContainerIdGpusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDockerEnvironmentIdContainersContainerIdGpusQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDockerEnvironmentIdDashboardQueryKey(
  params: Parameters<typeof client.docker>[0],
) {
  return ['docker', '/docker/{environmentId}/dashboard', params] as const
}

export function getDockerEnvironmentIdDashboardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docker>[0],
  options?: Parameters<ReturnType<typeof client.docker>['dashboard']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDockerEnvironmentIdDashboardQueryKey>
  >({
    queryKey: getDockerEnvironmentIdDashboardQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .docker(params)
        .dashboard.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDockerEnvironmentIdDashboard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.docker>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDockerEnvironmentIdDashboardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docker>['dashboard']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDockerEnvironmentIdDashboardQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDockerEnvironmentIdImagesQueryKey(
  params: Parameters<typeof client.docker>[0],
  options?: Parameters<ReturnType<typeof client.docker>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docker', '/docker/{environmentId}/images', params, keyArgs] as const
}

export function getDockerEnvironmentIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docker>[0],
  options?: Parameters<ReturnType<typeof client.docker>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDockerEnvironmentIdImagesQueryKey>
  >({
    queryKey: getDockerEnvironmentIdImagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .docker(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDockerEnvironmentIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.docker>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDockerEnvironmentIdImagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docker>['images']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDockerEnvironmentIdImagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEdgeGroupsQueryKey() {
  return ['edge_groups', '/edge_groups'] as const
}

export function getEdgeGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edge_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.edge_groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeGroupsQueryKey>
  >({
    queryKey: getEdgeGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.edge_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEdgeGroups<
  TData = Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edge_groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEdgeGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.edge_groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEdgeGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEdgeGroupsMutationKey() {
  return ['edge_groups', '/edge_groups', 'POST'] as const
}

export function getPostEdgeGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.edge_groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.edge_groups.post>[0]
      options?: Parameters<typeof client.edge_groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEdgeGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.edge_groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.edge_groups.post>[0]
            options?: Parameters<typeof client.edge_groups.post>[1]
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
    const mutationDefaults = getPostEdgeGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEdgeGroupsIdQueryKey(params: Parameters<typeof client.edge_groups>[0]) {
  return ['edge_groups', '/edge_groups/{id}', params] as const
}

export function getEdgeGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_groups>[0],
  options?: Parameters<ReturnType<typeof client.edge_groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeGroupsIdQueryKey>
  >({
    queryKey: getEdgeGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .edge_groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEdgeGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.edge_groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEdgeGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEdgeGroupsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutEdgeGroupsIdMutationKey() {
  return ['edge_groups', '/edge_groups/{id}', 'PUT'] as const
}

export function getPutEdgeGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.edge_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.edge_groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.edge_groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEdgeGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEdgeGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.edge_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.edge_groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.edge_groups>['put']>[1]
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
    const mutationDefaults = getPutEdgeGroupsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEdgeGroupsIdMutationKey() {
  return ['edge_groups', '/edge_groups/{id}', 'DELETE'] as const
}

export function getDeleteEdgeGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.edge_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.edge_groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.edge_groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEdgeGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEdgeGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.edge_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.edge_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.edge_groups>['delete']>[1]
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
    const mutationDefaults = getDeleteEdgeGroupsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEdgeJobsQueryKey() {
  return ['edge_jobs', '/edge_jobs'] as const
}

export function getEdgeJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.edge_jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeJobsQueryKey>
  >({
    queryKey: getEdgeJobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.edge_jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEdgeJobs<
  TData = Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEdgeJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.edge_jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEdgeJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEdgeJobsIdQueryKey(params: Parameters<typeof client.edge_jobs>[0]) {
  return ['edge_jobs', '/edge_jobs/{id}', params] as const
}

export function getEdgeJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: Parameters<ReturnType<typeof client.edge_jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeJobsIdQueryKey>
  >({
    queryKey: getEdgeJobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .edge_jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEdgeJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.edge_jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEdgeJobsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_jobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEdgeJobsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutEdgeJobsIdMutationKey() {
  return ['edge_jobs', '/edge_jobs/{id}', 'PUT'] as const
}

export function getPutEdgeJobsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.edge_jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.edge_jobs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.edge_jobs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEdgeJobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_jobs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEdgeJobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.edge_jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.edge_jobs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.edge_jobs>['put']>[1]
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
    const mutationDefaults = getPutEdgeJobsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEdgeJobsIdMutationKey() {
  return ['edge_jobs', '/edge_jobs/{id}', 'DELETE'] as const
}

export function getDeleteEdgeJobsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.edge_jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.edge_jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.edge_jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEdgeJobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEdgeJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.edge_jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.edge_jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.edge_jobs>['delete']>[1]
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
    const mutationDefaults = getDeleteEdgeJobsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEdgeJobsIdFileQueryKey(params: Parameters<typeof client.edge_jobs>[0]) {
  return ['edge_jobs', '/edge_jobs/{id}/file', params] as const
}

export function getEdgeJobsIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: Parameters<ReturnType<typeof client.edge_jobs>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeJobsIdFileQueryKey>
  >({
    queryKey: getEdgeJobsIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .edge_jobs(params)
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEdgeJobsIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.edge_jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEdgeJobsIdFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_jobs>['file']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEdgeJobsIdFileQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getEdgeJobsIdTasksQueryKey(params: Parameters<typeof client.edge_jobs>[0]) {
  return ['edge_jobs', '/edge_jobs/{id}/tasks', params] as const
}

export function getEdgeJobsIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: Parameters<ReturnType<typeof client.edge_jobs>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeJobsIdTasksQueryKey>
  >({
    queryKey: getEdgeJobsIdTasksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .edge_jobs(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEdgeJobsIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.edge_jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEdgeJobsIdTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_jobs>['tasks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEdgeJobsIdTasksQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getEdgeJobsIdTasksTaskIDLogsQueryKey(
  params: Parameters<typeof client.edge_jobs>[0],
  params2: Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
) {
  return ['edge_jobs', '/edge_jobs/{id}/tasks/{taskID}/logs', params, params2] as const
}

export function getEdgeJobsIdTasksTaskIDLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  params2: Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeJobsIdTasksTaskIDLogsQueryKey>
  >({
    queryKey: getEdgeJobsIdTasksTaskIDLogsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .edge_jobs(params)
        .tasks(params2)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEdgeJobsIdTasksTaskIDLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.edge_jobs>[0],
  params2: () => Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEdgeJobsIdTasksTaskIDLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEdgeJobsIdTasksTaskIDLogsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostEdgeJobsIdTasksTaskIDLogsMutationKey() {
  return ['edge_jobs', '/edge_jobs/{id}/tasks/{taskID}/logs', 'POST'] as const
}

export function getPostEdgeJobsIdTasksTaskIDLogsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  params2: Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeJobsIdTasksTaskIDLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_jobs(params).tasks(params2).logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEdgeJobsIdTasksTaskIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.edge_jobs>[0],
  params2: () => Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']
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
    const mutationDefaults = getPostEdgeJobsIdTasksTaskIDLogsMutationOptions<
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

export function getDeleteEdgeJobsIdTasksTaskIDLogsMutationKey() {
  return ['edge_jobs', '/edge_jobs/{id}/tasks/{taskID}/logs', 'DELETE'] as const
}

export function getDeleteEdgeJobsIdTasksTaskIDLogsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  params2: Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEdgeJobsIdTasksTaskIDLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .edge_jobs(params)
        .tasks(params2)
        .logs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEdgeJobsIdTasksTaskIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.edge_jobs>[0],
  params2: () => Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']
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
    const mutationDefaults = getDeleteEdgeJobsIdTasksTaskIDLogsMutationOptions<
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

export function getPostEdgeJobsCreateFileMutationKey() {
  return ['edge_jobs', '/edge_jobs/create/file', 'POST'] as const
}

export function getPostEdgeJobsCreateFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.create.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.edge_jobs.create.file.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.edge_jobs.create.file.post>[0]
      options?: Parameters<typeof client.edge_jobs.create.file.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeJobsCreateFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_jobs.create.file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEdgeJobsCreateFile<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.create.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.edge_jobs.create.file.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.edge_jobs.create.file.post>[0]
            options?: Parameters<typeof client.edge_jobs.create.file.post>[1]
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
    const mutationDefaults = getPostEdgeJobsCreateFileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEdgeJobsCreateStringMutationKey() {
  return ['edge_jobs', '/edge_jobs/create/string', 'POST'] as const
}

export function getPostEdgeJobsCreateStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.create.string.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.edge_jobs.create.string.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.edge_jobs.create.string.post>[0]
      options?: Parameters<typeof client.edge_jobs.create.string.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeJobsCreateStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_jobs.create.string.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEdgeJobsCreateString<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.create.string.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.edge_jobs.create.string.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.edge_jobs.create.string.post>[0]
            options?: Parameters<typeof client.edge_jobs.create.string.post>[1]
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
    const mutationDefaults = getPostEdgeJobsCreateStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEdgeStacksQueryKey(options?: Parameters<typeof client.edge_stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge_stacks', '/edge_stacks', keyArgs] as const
}

export function getEdgeStacksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edge_stacks.get>>['error'], null>,
>(options?: Parameters<typeof client.edge_stacks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeStacksQueryKey>
  >({
    queryKey: getEdgeStacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.edge_stacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEdgeStacks<
  TData = Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edge_stacks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEdgeStacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.edge_stacks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEdgeStacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEdgeStacksIdQueryKey(params: Parameters<typeof client.edge_stacks>[0]) {
  return ['edge_stacks', '/edge_stacks/{id}', params] as const
}

export function getEdgeStacksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_stacks>[0],
  options?: Parameters<ReturnType<typeof client.edge_stacks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeStacksIdQueryKey>
  >({
    queryKey: getEdgeStacksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .edge_stacks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEdgeStacksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.edge_stacks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEdgeStacksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_stacks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEdgeStacksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutEdgeStacksIdMutationKey() {
  return ['edge_stacks', '/edge_stacks/{id}', 'PUT'] as const
}

export function getPutEdgeStacksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.edge_stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.edge_stacks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.edge_stacks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEdgeStacksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_stacks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEdgeStacksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.edge_stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.edge_stacks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.edge_stacks>['put']>[1]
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
    const mutationDefaults = getPutEdgeStacksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEdgeStacksIdMutationKey() {
  return ['edge_stacks', '/edge_stacks/{id}', 'DELETE'] as const
}

export function getDeleteEdgeStacksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.edge_stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.edge_stacks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.edge_stacks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEdgeStacksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_stacks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEdgeStacksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.edge_stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.edge_stacks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.edge_stacks>['delete']>[1]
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
    const mutationDefaults = getDeleteEdgeStacksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEdgeStacksIdFileQueryKey(params: Parameters<typeof client.edge_stacks>[0]) {
  return ['edge_stacks', '/edge_stacks/{id}/file', params] as const
}

export function getEdgeStacksIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_stacks>[0],
  options?: Parameters<ReturnType<typeof client.edge_stacks>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEdgeStacksIdFileQueryKey>
  >({
    queryKey: getEdgeStacksIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .edge_stacks(params)
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEdgeStacksIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.edge_stacks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEdgeStacksIdFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_stacks>['file']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEdgeStacksIdFileQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutEdgeStacksIdStatusMutationKey() {
  return ['edge_stacks', '/edge_stacks/{id}/status', 'PUT'] as const
}

export function getPutEdgeStacksIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.edge_stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.edge_stacks>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.edge_stacks>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEdgeStacksIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_stacks(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEdgeStacksIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.edge_stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.edge_stacks>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.edge_stacks>['status']['put']>[1]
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
    const mutationDefaults = getPutEdgeStacksIdStatusMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEdgeStacksCreateFileMutationKey() {
  return ['edge_stacks', '/edge_stacks/create/file', 'POST'] as const
}

export function getPostEdgeStacksCreateFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_stacks.create.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.edge_stacks.create.file.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.edge_stacks.create.file.post>[0]
      options?: Parameters<typeof client.edge_stacks.create.file.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeStacksCreateFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_stacks.create.file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEdgeStacksCreateFile<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_stacks.create.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.edge_stacks.create.file.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.edge_stacks.create.file.post>[0]
            options?: Parameters<typeof client.edge_stacks.create.file.post>[1]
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
    const mutationDefaults = getPostEdgeStacksCreateFileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEdgeStacksCreateRepositoryMutationKey() {
  return ['edge_stacks', '/edge_stacks/create/repository', 'POST'] as const
}

export function getPostEdgeStacksCreateRepositoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.edge_stacks.create.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.edge_stacks.create.repository.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.edge_stacks.create.repository.post>[0]
      options?: Parameters<typeof client.edge_stacks.create.repository.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeStacksCreateRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_stacks.create.repository.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEdgeStacksCreateRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.edge_stacks.create.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.edge_stacks.create.repository.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.edge_stacks.create.repository.post>[0]
            options?: Parameters<typeof client.edge_stacks.create.repository.post>[1]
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
    const mutationDefaults = getPostEdgeStacksCreateRepositoryMutationOptions<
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

export function getPostEdgeStacksCreateStringMutationKey() {
  return ['edge_stacks', '/edge_stacks/create/string', 'POST'] as const
}

export function getPostEdgeStacksCreateStringMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.edge_stacks.create.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.edge_stacks.create.string.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.edge_stacks.create.string.post>[0]
      options?: Parameters<typeof client.edge_stacks.create.string.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeStacksCreateStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.edge_stacks.create.string.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEdgeStacksCreateString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.edge_stacks.create.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.edge_stacks.create.string.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.edge_stacks.create.string.post>[0]
            options?: Parameters<typeof client.edge_stacks.create.string.post>[1]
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
    const mutationDefaults = getPostEdgeStacksCreateStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEndpointGroupsQueryKey(
  options?: Parameters<typeof client.endpoint_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint_groups', '/endpoint_groups', keyArgs] as const
}

export function getEndpointGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.endpoint_groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointGroupsQueryKey>
  >({
    queryKey: getEndpointGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.endpoint_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointGroups<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint_groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoint_groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEndpointGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEndpointGroupsMutationKey() {
  return ['endpoint_groups', '/endpoint_groups', 'POST'] as const
}

export function getPostEndpointGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.endpoint_groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.endpoint_groups.post>[0]
      options?: Parameters<typeof client.endpoint_groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoint_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.endpoint_groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.endpoint_groups.post>[0]
            options?: Parameters<typeof client.endpoint_groups.post>[1]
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
    const mutationDefaults = getPostEndpointGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEndpointGroupsIdQueryKey(
  params: Parameters<typeof client.endpoint_groups>[0],
  options?: Parameters<ReturnType<typeof client.endpoint_groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint_groups', '/endpoint_groups/{id}', params, keyArgs] as const
}

export function getEndpointGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoint_groups>[0],
  options?: Parameters<ReturnType<typeof client.endpoint_groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointGroupsIdQueryKey>
  >({
    queryKey: getEndpointGroupsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .endpoint_groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.endpoint_groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.endpoint_groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEndpointGroupsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutEndpointGroupsIdMutationKey() {
  return ['endpoint_groups', '/endpoint_groups/{id}', 'PUT'] as const
}

export function getPutEndpointGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.endpoint_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.endpoint_groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.endpoint_groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEndpointGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoint_groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEndpointGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoint_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.endpoint_groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.endpoint_groups>['put']>[1]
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
    const mutationDefaults = getPutEndpointGroupsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEndpointGroupsIdMutationKey() {
  return ['endpoint_groups', '/endpoint_groups/{id}', 'DELETE'] as const
}

export function getDeleteEndpointGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.endpoint_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.endpoint_groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.endpoint_groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEndpointGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoint_groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEndpointGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoint_groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.endpoint_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.endpoint_groups>['delete']>[1]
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
    const mutationDefaults = getDeleteEndpointGroupsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutEndpointGroupsIdEndpointsEndpointIdMutationKey() {
  return ['endpoint_groups', '/endpoint_groups/{id}/endpoints/{endpointId}', 'PUT'] as const
}

export function getPutEndpointGroupsIdEndpointsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.endpoint_groups>[0],
  params2: Parameters<ReturnType<typeof client.endpoint_groups>['endpoints']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEndpointGroupsIdEndpointsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .endpoint_groups(params)
        .endpoints(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEndpointGroupsIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoint_groups>[0],
  params2: () => Parameters<ReturnType<typeof client.endpoint_groups>['endpoints']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']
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
    const mutationDefaults = getPutEndpointGroupsIdEndpointsEndpointIdMutationOptions<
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

export function getDeleteEndpointGroupsIdEndpointsEndpointIdMutationKey() {
  return ['endpoint_groups', '/endpoint_groups/{id}/endpoints/{endpointId}', 'DELETE'] as const
}

export function getDeleteEndpointGroupsIdEndpointsEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.endpoint_groups>[0],
  params2: Parameters<ReturnType<typeof client.endpoint_groups>['endpoints']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEndpointGroupsIdEndpointsEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .endpoint_groups(params)
        .endpoints(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEndpointGroupsIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoint_groups>[0],
  params2: () => Parameters<ReturnType<typeof client.endpoint_groups>['endpoints']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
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
    const mutationDefaults = getDeleteEndpointGroupsIdEndpointsEndpointIdMutationOptions<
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

export function getEndpointsQueryKey(options?: Parameters<typeof client.endpoints.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints', keyArgs] as const
}

export function getEndpointsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.get>>['error'], null>,
>(options?: Parameters<typeof client.endpoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsQueryKey>
  >({
    queryKey: getEndpointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEndpoints<
  TData = Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoints.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEndpointsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEndpointsMutationKey() {
  return ['endpoints', '/endpoints', 'POST'] as const
}

export function getPostEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.endpoints.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.endpoints.post>[0]
      options?: Parameters<typeof client.endpoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.endpoints.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.endpoints.post>[0]
            options?: Parameters<typeof client.endpoints.post>[1]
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
    const mutationDefaults = getPostEndpointsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEndpointsMutationKey() {
  return ['endpoints', '/endpoints', 'DELETE'] as const
}

export function getDeleteEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.endpoints.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.endpoints.delete>[0]
      options?: Parameters<typeof client.endpoints.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.endpoints.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.endpoints.delete>[0]
            options?: Parameters<typeof client.endpoints.delete>[1]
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
    const mutationDefaults = getDeleteEndpointsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEndpointsIdQueryKey(
  params: Parameters<typeof client.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.endpoints>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints/{id}', params, keyArgs] as const
}

export function getEndpointsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.endpoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsIdQueryKey>
  >({
    queryKey: getEndpointsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .endpoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.endpoints>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEndpointsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutEndpointsIdMutationKey() {
  return ['endpoints', '/endpoints/{id}', 'PUT'] as const
}

export function getPutEndpointsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.endpoints>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.endpoints>['put']>[0]
      options?: Parameters<ReturnType<typeof client.endpoints>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEndpointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEndpointsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.endpoints>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.endpoints>['put']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['put']>[1]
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
    const mutationDefaults = getPutEndpointsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEndpointsIdMutationKey() {
  return ['endpoints', '/endpoints/{id}', 'DELETE'] as const
}

export function getDeleteEndpointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.endpoints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.endpoints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEndpointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.endpoints>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['delete']>[1]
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
    const mutationDefaults = getDeleteEndpointsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutEndpointsIdAssociationMutationKey() {
  return ['endpoints', '/endpoints/{id}/association', 'PUT'] as const
}

export function getPutEndpointsIdAssociationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['association']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['association']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.endpoints>['association']['put']>[0]
      options?: Parameters<ReturnType<typeof client.endpoints>['association']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEndpointsIdAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints(params).association.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEndpointsIdAssociation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['association']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['association']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.endpoints>['association']['put']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['association']['put']>[1]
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
    const mutationDefaults = getPutEndpointsIdAssociationMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEndpointsIdDockerV2BrowsePutMutationKey() {
  return ['endpoints', '/endpoints/{id}/docker/v2/browse/put', 'POST'] as const
}

export function getPostEndpointsIdDockerV2BrowsePutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointsIdDockerV2BrowsePutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .endpoints(params)
        .docker.v2.browse.put.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointsIdDockerV2BrowsePut<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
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
    const mutationDefaults = getPostEndpointsIdDockerV2BrowsePutMutationOptions<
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

export function getEndpointsIdDockerhubRegistryIdQueryKey(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['dockerhub']>[0],
) {
  return ['endpoints', '/endpoints/{id}/dockerhub/{registryId}', params, params2] as const
}

export function getEndpointsIdDockerhubRegistryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['dockerhub']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsIdDockerhubRegistryIdQueryKey>
  >({
    queryKey: getEndpointsIdDockerhubRegistryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .endpoints(params)
        .dockerhub(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointsIdDockerhubRegistryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  params2: () => Parameters<ReturnType<typeof client.endpoints>['dockerhub']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointsIdDockerhubRegistryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEndpointsIdDockerhubRegistryIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostEndpointsIdEdgeJobsJobIDLogsMutationKey() {
  return ['endpoints', '/endpoints/{id}/edge/jobs/{jobID}/logs', 'POST'] as const
}

export function getPostEndpointsIdEdgeJobsJobIDLogsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['edge']['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointsIdEdgeJobsJobIDLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .endpoints(params)
        .edge.jobs(params2)
        .logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointsIdEdgeJobsJobIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  params2: () => Parameters<ReturnType<typeof client.endpoints>['edge']['jobs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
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
    const mutationDefaults = getPostEndpointsIdEdgeJobsJobIDLogsMutationOptions<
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

export function getEndpointsIdEdgeStacksStackIdQueryKey(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['edge']['stacks']>[0],
) {
  return ['endpoints', '/endpoints/{id}/edge/stacks/{stackId}', params, params2] as const
}

export function getEndpointsIdEdgeStacksStackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['edge']['stacks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsIdEdgeStacksStackIdQueryKey>
  >({
    queryKey: getEndpointsIdEdgeStacksStackIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .endpoints(params)
        .edge.stacks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointsIdEdgeStacksStackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  params2: () => Parameters<ReturnType<typeof client.endpoints>['edge']['stacks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointsIdEdgeStacksStackIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEndpointsIdEdgeStacksStackIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getEndpointsIdEdgeStatusQueryKey(params: Parameters<typeof client.endpoints>[0]) {
  return ['endpoints', '/endpoints/{id}/edge/status', params] as const
}

export function getEndpointsIdEdgeStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.endpoints>['edge']['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsIdEdgeStatusQueryKey>
  >({
    queryKey: getEndpointsIdEdgeStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .endpoints(params)
        .edge.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointsIdEdgeStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointsIdEdgeStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.endpoints>['edge']['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEndpointsIdEdgeStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutEndpointsIdForceupdateserviceMutationKey() {
  return ['endpoints', '/endpoints/{id}/forceupdateservice', 'PUT'] as const
}

export function getPutEndpointsIdForceupdateserviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>[0]
      options?: Parameters<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEndpointsIdForceupdateserviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints(params).forceupdateservice.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEndpointsIdForceupdateservice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.endpoints>['forceupdateservice']['put']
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
    const mutationDefaults = getPutEndpointsIdForceupdateserviceMutationOptions<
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

export function getEndpointsIdKubernetesHelmQueryKey(
  params: Parameters<typeof client.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints/{id}/kubernetes/helm', params, keyArgs] as const
}

export function getEndpointsIdKubernetesHelmQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsIdKubernetesHelmQueryKey>
  >({
    queryKey: getEndpointsIdKubernetesHelmQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .endpoints(params)
        .kubernetes.helm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointsIdKubernetesHelm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointsIdKubernetesHelmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEndpointsIdKubernetesHelmQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostEndpointsIdKubernetesHelmMutationKey() {
  return ['endpoints', '/endpoints/{id}/kubernetes/helm', 'POST'] as const
}

export function getPostEndpointsIdKubernetesHelmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>[0]
      options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointsIdKubernetesHelmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints(params).kubernetes.helm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointsIdKubernetesHelm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']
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
    const mutationDefaults = getPostEndpointsIdKubernetesHelmMutationOptions<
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

export function getEndpointsIdKubernetesHelmReleaseQueryKey(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'endpoints',
    '/endpoints/{id}/kubernetes/helm/{release}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getEndpointsIdKubernetesHelmReleaseQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsIdKubernetesHelmReleaseQueryKey>
  >({
    queryKey: getEndpointsIdKubernetesHelmReleaseQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .endpoints(params)
        .kubernetes.helm(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointsIdKubernetesHelmRelease<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  params2: () => Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointsIdKubernetesHelmReleaseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEndpointsIdKubernetesHelmReleaseQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteEndpointsIdKubernetesHelmReleaseMutationKey() {
  return ['endpoints', '/endpoints/{id}/kubernetes/helm/{release}', 'DELETE'] as const
}

export function getDeleteEndpointsIdKubernetesHelmReleaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEndpointsIdKubernetesHelmReleaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .endpoints(params)
        .kubernetes.helm(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEndpointsIdKubernetesHelmRelease<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  params2: () => Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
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
    const mutationDefaults = getDeleteEndpointsIdKubernetesHelmReleaseMutationOptions<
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

export function getEndpointsIdKubernetesHelmReleaseHistoryQueryKey(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'endpoints',
    '/endpoints/{id}/kubernetes/helm/{release}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getEndpointsIdKubernetesHelmReleaseHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsIdKubernetesHelmReleaseHistoryQueryKey>
  >({
    queryKey: getEndpointsIdKubernetesHelmReleaseHistoryQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .endpoints(params)
        .kubernetes.helm(params2)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointsIdKubernetesHelmReleaseHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  params2: () => Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.endpoints>['kubernetes']['helm']
                >['history']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointsIdKubernetesHelmReleaseHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEndpointsIdKubernetesHelmReleaseHistoryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostEndpointsIdKubernetesHelmReleaseRollbackMutationKey() {
  return ['endpoints', '/endpoints/{id}/kubernetes/helm/{release}/rollback', 'POST'] as const
}

export function getPostEndpointsIdKubernetesHelmReleaseRollbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['rollback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['rollback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['rollback']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['rollback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointsIdKubernetesHelmReleaseRollbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .endpoints(params)
        .kubernetes.helm(params2)
        .rollback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointsIdKubernetesHelmReleaseRollback<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['rollback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  params2: () => Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.endpoints>['kubernetes']['helm']
                >['rollback']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.endpoints>['kubernetes']['helm']
              >['rollback']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.endpoints>['kubernetes']['helm']
              >['rollback']['post']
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
    const mutationDefaults = getPostEndpointsIdKubernetesHelmReleaseRollbackMutationOptions<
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

export function getEndpointsIdRegistriesQueryKey(
  params: Parameters<typeof client.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.endpoints>['registries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints/{id}/registries', params, keyArgs] as const
}

export function getEndpointsIdRegistriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.endpoints>['registries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsIdRegistriesQueryKey>
  >({
    queryKey: getEndpointsIdRegistriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .endpoints(params)
        .registries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointsIdRegistries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointsIdRegistriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.endpoints>['registries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEndpointsIdRegistriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutEndpointsIdRegistriesRegistryIdMutationKey() {
  return ['endpoints', '/endpoints/{id}/registries/{registryId}', 'PUT'] as const
}

export function getPutEndpointsIdRegistriesRegistryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['registries']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEndpointsIdRegistriesRegistryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints(params).registries(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEndpointsIdRegistriesRegistryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  params2: () => Parameters<ReturnType<typeof client.endpoints>['registries']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']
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
    const mutationDefaults = getPutEndpointsIdRegistriesRegistryIdMutationOptions<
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

export function getPutEndpointsIdSettingsMutationKey() {
  return ['endpoints', '/endpoints/{id}/settings', 'PUT'] as const
}

export function getPutEndpointsIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.endpoints>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.endpoints>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEndpointsIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints(params).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEndpointsIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.endpoints>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['settings']['put']>[1]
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
    const mutationDefaults = getPutEndpointsIdSettingsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEndpointsIdSnapshotMutationKey() {
  return ['endpoints', '/endpoints/{id}/snapshot', 'POST'] as const
}

export function getPostEndpointsIdSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['snapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.endpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['snapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.endpoints>['snapshot']['post']>[0]
      options?: Parameters<ReturnType<typeof client.endpoints>['snapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointsIdSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints(params).snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointsIdSnapshot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['snapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['snapshot']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.endpoints>['snapshot']['post']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['snapshot']['post']>[1]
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
    const mutationDefaults = getPostEndpointsIdSnapshotMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEndpointsDeleteMutationKey() {
  return ['endpoints', '/endpoints/delete', 'POST'] as const
}

export function getPostEndpointsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.endpoints.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.endpoints.delete.post>[0]
      options?: Parameters<typeof client.endpoints.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.endpoints.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.endpoints.delete.post>[0]
            options?: Parameters<typeof client.endpoints.delete.post>[1]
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
    const mutationDefaults = getPostEndpointsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEndpointsGlobalKeyMutationKey() {
  return ['endpoints', '/endpoints/global-key', 'POST'] as const
}

export function getPostEndpointsGlobalKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.endpoints)['global-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.endpoints)['global-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.endpoints)['global-key']['post']>[0]
      options?: Parameters<(typeof client.endpoints)['global-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointsGlobalKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints['global-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointsGlobalKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.endpoints)['global-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.endpoints)['global-key']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.endpoints)['global-key']['post']>[0]
            options?: Parameters<(typeof client.endpoints)['global-key']['post']>[1]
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
    const mutationDefaults = getPostEndpointsGlobalKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutEndpointsRelationsMutationKey() {
  return ['endpoints', '/endpoints/relations', 'PUT'] as const
}

export function getPutEndpointsRelationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.relations.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.endpoints.relations.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.endpoints.relations.put>[0]
      options?: Parameters<typeof client.endpoints.relations.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEndpointsRelationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints.relations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEndpointsRelations<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.relations.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.endpoints.relations.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.endpoints.relations.put>[0]
            options?: Parameters<typeof client.endpoints.relations.put>[1]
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
    const mutationDefaults = getPutEndpointsRelationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEndpointsSnapshotMutationKey() {
  return ['endpoints', '/endpoints/snapshot', 'POST'] as const
}

export function getPostEndpointsSnapshotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.endpoints.snapshot.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.endpoints.snapshot.post>[0]
      options?: Parameters<typeof client.endpoints.snapshot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointsSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.endpoints.snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointsSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.endpoints.snapshot.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.endpoints.snapshot.post>[0]
            options?: Parameters<typeof client.endpoints.snapshot.post>[1]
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
    const mutationDefaults = getPostEndpointsSnapshotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEndpointsSummaryQueryKey() {
  return ['endpoints', '/endpoints/summary'] as const
}

export function getEndpointsSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.endpoints.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.endpoints.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.endpoints.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsSummaryQueryKey>
  >({
    queryKey: getEndpointsSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.endpoints.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEndpointsSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.endpoints.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.endpoints.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEndpointsSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoints.summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEndpointsSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGitopsRepoFilePreviewMutationKey() {
  return ['gitops', '/gitops/repo/file/preview', 'POST'] as const
}

export function getPostGitopsRepoFilePreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.repo.file.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.gitops.repo.file.preview.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.gitops.repo.file.preview.post>[0]
      options?: Parameters<typeof client.gitops.repo.file.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGitopsRepoFilePreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gitops.repo.file.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGitopsRepoFilePreview<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.repo.file.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gitops.repo.file.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gitops.repo.file.preview.post>[0]
            options?: Parameters<typeof client.gitops.repo.file.preview.post>[1]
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
    const mutationDefaults = getPostGitopsRepoFilePreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGitopsSourcesQueryKey(
  options?: Parameters<typeof client.gitops.sources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gitops', '/gitops/sources', keyArgs] as const
}

export function getGitopsSourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.get>>['error'], null>,
>(options?: Parameters<typeof client.gitops.sources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGitopsSourcesQueryKey>
  >({
    queryKey: getGitopsSourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gitops.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGitopsSources<
  TData = Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGitopsSourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gitops.sources.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGitopsSourcesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGitopsSourcesIdQueryKey(params: Parameters<typeof client.gitops.sources>[0]) {
  return ['gitops', '/gitops/sources/{id}', params] as const
}

export function getGitopsSourcesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.sources>[0],
  options?: Parameters<ReturnType<typeof client.gitops.sources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGitopsSourcesIdQueryKey>
  >({
    queryKey: getGitopsSourcesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gitops
        .sources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGitopsSourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gitops.sources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGitopsSourcesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gitops.sources>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGitopsSourcesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutGitopsSourcesIdMutationKey() {
  return ['gitops', '/gitops/sources/{id}', 'PUT'] as const
}

export function getPutGitopsSourcesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.gitops.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gitops.sources>['put']>[0]
      options?: Parameters<ReturnType<typeof client.gitops.sources>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGitopsSourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gitops.sources(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGitopsSourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.gitops.sources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gitops.sources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.gitops.sources>['put']>[1]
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
    const mutationDefaults = getPutGitopsSourcesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGitopsSourcesIdMutationKey() {
  return ['gitops', '/gitops/sources/{id}', 'DELETE'] as const
}

export function getDeleteGitopsSourcesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.gitops.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.gitops.sources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.gitops.sources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGitopsSourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gitops.sources(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGitopsSourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.gitops.sources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.gitops.sources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.gitops.sources>['delete']>[1]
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
    const mutationDefaults = getDeleteGitopsSourcesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutGitopsSourcesIdAccessMutationKey() {
  return ['gitops', '/gitops/sources/{id}/access', 'PUT'] as const
}

export function getPutGitopsSourcesIdAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.gitops.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['access']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gitops.sources>['access']['put']>[0]
      options?: Parameters<ReturnType<typeof client.gitops.sources>['access']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGitopsSourcesIdAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gitops.sources(params).access.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGitopsSourcesIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.gitops.sources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['access']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gitops.sources>['access']['put']>[0]
            options?: Parameters<ReturnType<typeof client.gitops.sources>['access']['put']>[1]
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
    const mutationDefaults = getPutGitopsSourcesIdAccessMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGitopsSourcesIdTestMutationKey() {
  return ['gitops', '/gitops/sources/{id}/test', 'POST'] as const
}

export function getPostGitopsSourcesIdTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.gitops.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gitops.sources>['test']['post']>[0]
      options?: Parameters<ReturnType<typeof client.gitops.sources>['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGitopsSourcesIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gitops.sources(params).test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGitopsSourcesIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.gitops.sources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['test']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gitops.sources>['test']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gitops.sources>['test']['post']>[1]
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
    const mutationDefaults = getPostGitopsSourcesIdTestMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGitopsSourcesIdWorkflowsQueryKey(
  params: Parameters<typeof client.gitops.sources>[0],
) {
  return ['gitops', '/gitops/sources/{id}/workflows', params] as const
}

export function getGitopsSourcesIdWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.sources>[0],
  options?: Parameters<ReturnType<typeof client.gitops.sources>['workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGitopsSourcesIdWorkflowsQueryKey>
  >({
    queryKey: getGitopsSourcesIdWorkflowsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gitops
        .sources(params)
        .workflows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGitopsSourcesIdWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gitops.sources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGitopsSourcesIdWorkflowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gitops.sources>['workflows']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGitopsSourcesIdWorkflowsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostGitopsSourcesGitMutationKey() {
  return ['gitops', '/gitops/sources/git', 'POST'] as const
}

export function getPostGitopsSourcesGitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.git.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.gitops.sources.git.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.gitops.sources.git.post>[0]
      options?: Parameters<typeof client.gitops.sources.git.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGitopsSourcesGitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gitops.sources.git.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGitopsSourcesGit<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.git.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gitops.sources.git.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gitops.sources.git.post>[0]
            options?: Parameters<typeof client.gitops.sources.git.post>[1]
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
    const mutationDefaults = getPostGitopsSourcesGitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGitopsSourcesSummaryQueryKey() {
  return ['gitops', '/gitops/sources/summary'] as const
}

export function getGitopsSourcesSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gitops.sources.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.gitops.sources.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gitops.sources.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGitopsSourcesSummaryQueryKey>
  >({
    queryKey: getGitopsSourcesSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gitops.sources.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGitopsSourcesSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.gitops.sources.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gitops.sources.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGitopsSourcesSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gitops.sources.summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGitopsSourcesSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGitopsSourcesTestMutationKey() {
  return ['gitops', '/gitops/sources/test', 'POST'] as const
}

export function getPostGitopsSourcesTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.gitops.sources.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.gitops.sources.test.post>[0]
      options?: Parameters<typeof client.gitops.sources.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGitopsSourcesTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gitops.sources.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGitopsSourcesTest<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.gitops.sources.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.gitops.sources.test.post>[0]
            options?: Parameters<typeof client.gitops.sources.test.post>[1]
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
    const mutationDefaults = getPostGitopsSourcesTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGitopsWorkflowsQueryKey(
  options?: Parameters<typeof client.gitops.workflows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gitops', '/gitops/workflows', keyArgs] as const
}

export function getGitopsWorkflowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.workflows.get>>['error'], null>,
>(options?: Parameters<typeof client.gitops.workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGitopsWorkflowsQueryKey>
  >({
    queryKey: getGitopsWorkflowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gitops.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGitopsWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.workflows.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGitopsWorkflowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gitops.workflows.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGitopsWorkflowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGitopsWorkflowsIdQueryKey(
  params: Parameters<typeof client.gitops.workflows>[0],
) {
  return ['gitops', '/gitops/workflows/{id}', params] as const
}

export function getGitopsWorkflowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.workflows>[0],
  options?: Parameters<ReturnType<typeof client.gitops.workflows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGitopsWorkflowsIdQueryKey>
  >({
    queryKey: getGitopsWorkflowsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gitops
        .workflows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGitopsWorkflowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.gitops.workflows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGitopsWorkflowsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gitops.workflows>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGitopsWorkflowsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGitopsWorkflowsSummaryQueryKey() {
  return ['gitops', '/gitops/workflows/summary'] as const
}

export function getGitopsWorkflowsSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.gitops.workflows.summary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGitopsWorkflowsSummaryQueryKey>
  >({
    queryKey: getGitopsWorkflowsSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gitops.workflows.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGitopsWorkflowsSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGitopsWorkflowsSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gitops.workflows.summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGitopsWorkflowsSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getKubernetesIdApplicationsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/applications', params, keyArgs] as const
}

export function getKubernetesIdApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['applications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdApplicationsQueryKey>
  >({
    queryKey: getKubernetesIdApplicationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .applications.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.kubernetes>['applications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getKubernetesIdApplicationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdApplicationsCountQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/applications/count', params] as const
}

export function getKubernetesIdApplicationsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['applications']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdApplicationsCountQueryKey>
  >({
    queryKey: getKubernetesIdApplicationsCountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .applications.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdApplicationsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdApplicationsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['applications']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdApplicationsCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdClusterRoleBindingsDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/cluster_role_bindings/delete', 'POST'] as const
}

export function getPostKubernetesIdClusterRoleBindingsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdClusterRoleBindingsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .cluster_role_bindings.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdClusterRoleBindingsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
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
    const mutationDefaults = getPostKubernetesIdClusterRoleBindingsDeleteMutationOptions<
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

export function getPostKubernetesIdClusterRolesDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/cluster_roles/delete', 'POST'] as const
}

export function getPostKubernetesIdClusterRolesDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdClusterRolesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .cluster_roles.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdClusterRolesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']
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
    const mutationDefaults = getPostKubernetesIdClusterRolesDeleteMutationOptions<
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

export function getKubernetesIdClusterrolebindingsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/clusterrolebindings', params] as const
}

export function getKubernetesIdClusterrolebindingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdClusterrolebindingsQueryKey>
  >({
    queryKey: getKubernetesIdClusterrolebindingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .clusterrolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdClusterrolebindings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdClusterrolebindingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdClusterrolebindingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdClusterrolesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/clusterroles', params] as const
}

export function getKubernetesIdClusterrolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['clusterroles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdClusterrolesQueryKey>
  >({
    queryKey: getKubernetesIdClusterrolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .clusterroles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdClusterroles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdClusterrolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['clusterroles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdClusterrolesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdConfigmapsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/configmaps', params, keyArgs] as const
}

export function getKubernetesIdConfigmapsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdConfigmapsQueryKey>
  >({
    queryKey: getKubernetesIdConfigmapsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .configmaps.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdConfigmaps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdConfigmapsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getKubernetesIdConfigmapsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdConfigmapsCountQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/configmaps/count', params] as const
}

export function getKubernetesIdConfigmapsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdConfigmapsCountQueryKey>
  >({
    queryKey: getKubernetesIdConfigmapsCountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .configmaps.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdConfigmapsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdConfigmapsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdConfigmapsCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdCronJobsQueryKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/cron_jobs', params] as const
}

export function getKubernetesIdCronJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdCronJobsQueryKey>
  >({
    queryKey: getKubernetesIdCronJobsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .cron_jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdCronJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdCronJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdCronJobsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdCronJobsDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/cron_jobs/delete', 'POST'] as const
}

export function getPostKubernetesIdCronJobsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdCronJobsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).cron_jobs.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdCronJobsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']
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
    const mutationDefaults = getPostKubernetesIdCronJobsDeleteMutationOptions<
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

export function getKubernetesIdDashboardQueryKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/dashboard', params] as const
}

export function getKubernetesIdDashboardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['dashboard']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdDashboardQueryKey>
  >({
    queryKey: getKubernetesIdDashboardQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .dashboard.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdDashboard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdDashboardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['dashboard']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdDashboardQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdDeploymentsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/deployments', params, keyArgs] as const
}

export function getKubernetesIdDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdDeploymentsQueryKey>
  >({
    queryKey: getKubernetesIdDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['deployments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdDeploymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdDescribeQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['describe']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/describe', params, keyArgs] as const
}

export function getKubernetesIdDescribeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['describe']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdDescribeQueryKey>
  >({
    queryKey: getKubernetesIdDescribeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .describe.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdDescribe<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdDescribeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.kubernetes>['describe']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getKubernetesIdDescribeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdEventsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/events', params, keyArgs] as const
}

export function getKubernetesIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdEventsQueryKey>
  >({
    queryKey: getKubernetesIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdEventsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdIngressclassesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/ingressclasses', params] as const
}

export function getKubernetesIdIngressclassesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdIngressclassesQueryKey>
  >({
    queryKey: getKubernetesIdIngressclassesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .ingressclasses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdIngressclasses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdIngressclassesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdIngressclassesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdIngresscontrollersQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/ingresscontrollers', params, keyArgs] as const
}

export function getKubernetesIdIngresscontrollersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdIngresscontrollersQueryKey>
  >({
    queryKey: getKubernetesIdIngresscontrollersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .ingresscontrollers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdIngresscontrollers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdIngresscontrollersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdIngresscontrollersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdIngresscontrollersMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/ingresscontrollers', 'PUT'] as const
}

export function getPutKubernetesIdIngresscontrollersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>[0]
      options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdIngresscontrollersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).ingresscontrollers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdIngresscontrollers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']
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
    const mutationDefaults = getPutKubernetesIdIngresscontrollersMutationOptions<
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

export function getKubernetesIdIngressesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/ingresses', params, keyArgs] as const
}

export function getKubernetesIdIngressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdIngressesQueryKey>
  >({
    queryKey: getKubernetesIdIngressesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .ingresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdIngresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdIngressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdIngressesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdIngressesCountQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/ingresses/count', params] as const
}

export function getKubernetesIdIngressesCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdIngressesCountQueryKey>
  >({
    queryKey: getKubernetesIdIngressesCountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .ingresses.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdIngressesCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdIngressesCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdIngressesCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdIngressesDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/ingresses/delete', 'POST'] as const
}

export function getPostKubernetesIdIngressesDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdIngressesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).ingresses.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdIngressesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']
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
    const mutationDefaults = getPostKubernetesIdIngressesDeleteMutationOptions<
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

export function getKubernetesIdJobsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/jobs', params, keyArgs] as const
}

export function getKubernetesIdJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdJobsQueryKey>
  >({
    queryKey: getKubernetesIdJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKubernetesIdJobsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostKubernetesIdJobsDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/jobs/delete', 'POST'] as const
}

export function getPostKubernetesIdJobsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdJobsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).jobs.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdJobsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>[1]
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
    const mutationDefaults = getPostKubernetesIdJobsDeleteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKubernetesIdManifestsDryRunMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/manifests/dry_run', 'POST'] as const
}

export function getPostKubernetesIdManifestsDryRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdManifestsDryRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).manifests.dry_run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdManifestsDryRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']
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
    const mutationDefaults = getPostKubernetesIdManifestsDryRunMutationOptions<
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

export function getKubernetesIdMaxResourceLimitsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/max_resource_limits', params] as const
}

export function getKubernetesIdMaxResourceLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdMaxResourceLimitsQueryKey>
  >({
    queryKey: getKubernetesIdMaxResourceLimitsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .max_resource_limits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdMaxResourceLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdMaxResourceLimitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdMaxResourceLimitsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdMetricsApplicationsResourcesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<
    ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/metrics/applications_resources', params, keyArgs] as const
}

export function getKubernetesIdMetricsApplicationsResourcesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<
    ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdMetricsApplicationsResourcesQueryKey>
  >({
    queryKey: getKubernetesIdMetricsApplicationsResourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .metrics.applications_resources.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdMetricsApplicationsResources<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdMetricsApplicationsResourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getKubernetesIdMetricsApplicationsResourcesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdMetricsNodesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/metrics/nodes', params] as const
}

export function getKubernetesIdMetricsNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdMetricsNodesQueryKey>
  >({
    queryKey: getKubernetesIdMetricsNodesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .metrics.nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdMetricsNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdMetricsNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdMetricsNodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdMetricsNodesNameQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/metrics/nodes/{name}', params, params2] as const
}

export function getKubernetesIdMetricsNodesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdMetricsNodesNameQueryKey>
  >({
    queryKey: getKubernetesIdMetricsNodesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .metrics.nodes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdMetricsNodesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdMetricsNodesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdMetricsNodesNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdMetricsPodsNamespaceNameQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/metrics/pods/{namespace}/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getKubernetesIdMetricsPodsNamespaceNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdMetricsPodsNamespaceNameQueryKey>
  >({
    queryKey: getKubernetesIdMetricsPodsNamespaceNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .metrics.pods(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdMetricsPodsNamespaceName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdMetricsPodsNamespaceNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdMetricsPodsNamespaceNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdMetricsPodsNamespaceNamespaceQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/metrics/pods/namespace/{namespace}',
    params,
    params2,
  ] as const
}

export function getKubernetesIdMetricsPodsNamespaceNamespaceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdMetricsPodsNamespaceNamespaceQueryKey>
  >({
    queryKey: getKubernetesIdMetricsPodsNamespaceNamespaceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .metrics.pods.namespace(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdMetricsPodsNamespaceNamespace<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<
    ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdMetricsPodsNamespaceNamespaceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdMetricsPodsNamespaceNamespaceQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdNamespacesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/namespaces', params, keyArgs] as const
}

export function getKubernetesIdNamespacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdNamespacesMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces', 'PUT'] as const
}

export function getPutKubernetesIdNamespacesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['put']>[0]
      options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdNamespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).namespaces.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['put']>[0]
            options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['put']>[1]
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
    const mutationDefaults = getPutKubernetesIdNamespacesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKubernetesIdNamespacesMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces', 'POST'] as const
}

export function getPostKubernetesIdNamespacesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['post']>[0]
      options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdNamespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).namespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['post']>[0]
            options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['post']>[1]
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
    const mutationDefaults = getPostKubernetesIdNamespacesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteKubernetesIdNamespacesMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces', 'DELETE'] as const
}

export function getDeleteKubernetesIdNamespacesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKubernetesIdNamespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).namespaces.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['delete']>[1]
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
    const mutationDefaults = getDeleteKubernetesIdNamespacesMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespace<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdNamespacesNamespaceMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}', 'PUT'] as const
}

export function getPutKubernetesIdNamespacesNamespaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdNamespacesNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).namespaces(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespacesNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']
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
    const mutationDefaults = getPutKubernetesIdNamespacesNamespaceMutationOptions<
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

export function getPostKubernetesIdNamespacesNamespaceConfigmapsMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/configmaps', 'POST'] as const
}

export function getPostKubernetesIdNamespacesNamespaceConfigmapsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdNamespacesNamespaceConfigmapsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .configmaps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdNamespacesNamespaceConfigmaps<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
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
    const mutationDefaults = getPostKubernetesIdNamespacesNamespaceConfigmapsMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
    params,
    params2,
    params3,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .configmaps(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceConfigmapsConfigmap<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdNamespacesNamespaceConfigmapsConfigmapMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
    'PUT',
  ] as const
}

export function getPutKubernetesIdNamespacesNamespaceConfigmapsConfigmapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdNamespacesNamespaceConfigmapsConfigmapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .configmaps(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespacesNamespaceConfigmapsConfigmap<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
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
      getPutKubernetesIdNamespacesNamespaceConfigmapsConfigmapMutationOptions<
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

export function getDeleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
    'DELETE',
  ] as const
}

export function getDeleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .configmaps(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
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
      getDeleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceDeploymentsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceDeploymentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceDeploymentsQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceDeploymentsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceDeployments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceDeploymentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdNamespacesNamespaceDeploymentsMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/deployments', 'POST'] as const
}

export function getPostKubernetesIdNamespacesNamespaceDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdNamespacesNamespaceDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdNamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.kubernetes>['namespaces']
                >['deployments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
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
    const mutationDefaults = getPostKubernetesIdNamespacesNamespaceDeploymentsMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceDeploymentsNameQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceDeploymentsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceDeploymentsNameQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceDeploymentsNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .deployments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceDeploymentsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceDeploymentsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceDeploymentsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdNamespacesNamespaceDeploymentsNameMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    'PUT',
  ] as const
}

export function getPutKubernetesIdNamespacesNamespaceDeploymentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdNamespacesNamespaceDeploymentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .deployments(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
    const mutationDefaults = getPutKubernetesIdNamespacesNamespaceDeploymentsNameMutationOptions<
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

export function getDeleteKubernetesIdNamespacesNamespaceDeploymentsNameMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    'DELETE',
  ] as const
}

export function getDeleteKubernetesIdNamespacesNamespaceDeploymentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKubernetesIdNamespacesNamespaceDeploymentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .deployments(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteKubernetesIdNamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
    const mutationDefaults = getDeleteKubernetesIdNamespacesNamespaceDeploymentsNameMutationOptions<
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

export function getPatchKubernetesIdNamespacesNamespaceDeploymentsNameMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    'PATCH',
  ] as const
}

export function getPatchKubernetesIdNamespacesNamespaceDeploymentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchKubernetesIdNamespacesNamespaceDeploymentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .deployments(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchKubernetesIdNamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
    const mutationDefaults = getPatchKubernetesIdNamespacesNamespaceDeploymentsNameMutationOptions<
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

export function getPostKubernetesIdNamespacesNamespaceDeploymentsNameRollbackMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}/rollback',
    'POST',
  ] as const
}

export function getPostKubernetesIdNamespacesNamespaceDeploymentsNameRollbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['rollback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['rollback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['rollback']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['rollback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdNamespacesNamespaceDeploymentsNameRollbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .deployments(params3)
        .rollback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdNamespacesNamespaceDeploymentsNameRollback<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['rollback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
                >['rollback']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['rollback']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['rollback']['post']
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
      getPostKubernetesIdNamespacesNamespaceDeploymentsNameRollbackMutationOptions<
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

export function getPutKubernetesIdNamespacesNamespaceDeploymentsNameScaleMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}/scale',
    'PUT',
  ] as const
}

export function getPutKubernetesIdNamespacesNamespaceDeploymentsNameScaleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['scale']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['scale']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['scale']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['scale']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdNamespacesNamespaceDeploymentsNameScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .deployments(params3)
        .scale.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespacesNamespaceDeploymentsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['scale']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
                >['scale']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['scale']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['scale']['put']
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
      getPutKubernetesIdNamespacesNamespaceDeploymentsNameScaleMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceEventsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/events',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceEventsQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceEventsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceEventsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdNamespacesNamespaceIngresscontrollersQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresscontrollers',
    params,
    params2,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceIngresscontrollersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['ingresscontrollers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceIngresscontrollersQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceIngresscontrollersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .ingresscontrollers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceIngresscontrollers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.kubernetes>['namespaces']
                >['ingresscontrollers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceIngresscontrollersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceIngresscontrollersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdNamespacesNamespaceIngresscontrollersMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresscontrollers',
    'PUT',
  ] as const
}

export function getPutKubernetesIdNamespacesNamespaceIngresscontrollersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['ingresscontrollers']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdNamespacesNamespaceIngresscontrollersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .ingresscontrollers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespacesNamespaceIngresscontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.kubernetes>['namespaces']
                >['ingresscontrollers']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.kubernetes>['namespaces']
              >['ingresscontrollers']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.kubernetes>['namespaces']
              >['ingresscontrollers']['put']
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
    const mutationDefaults = getPutKubernetesIdNamespacesNamespaceIngresscontrollersMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceIngressesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresses',
    params,
    params2,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceIngressesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceIngressesQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceIngressesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .ingresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceIngresses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceIngressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceIngressesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdNamespacesNamespaceIngressesMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/ingresses', 'PUT'] as const
}

export function getPutKubernetesIdNamespacesNamespaceIngressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdNamespacesNamespaceIngressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .ingresses.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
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
    const mutationDefaults = getPutKubernetesIdNamespacesNamespaceIngressesMutationOptions<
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

export function getPostKubernetesIdNamespacesNamespaceIngressesMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/ingresses', 'POST'] as const
}

export function getPostKubernetesIdNamespacesNamespaceIngressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdNamespacesNamespaceIngressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .ingresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdNamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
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
    const mutationDefaults = getPostKubernetesIdNamespacesNamespaceIngressesMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceIngressesIngressQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
  >[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresses/{ingress}',
    params,
    params2,
    params3,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceIngressesIngressQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceIngressesIngressQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceIngressesIngressQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .ingresses(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceIngressesIngress<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceIngressesIngressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceIngressesIngressQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims',
    params,
    params2,
  ] as const
}

export function getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.kubernetes>['namespaces']
    >['persistent_volume_claims']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['persistent_volume_claims']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .persistent_volume_claims.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespacePersistentVolumeClaims<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.kubernetes>['namespaces']
                >['persistent_volume_claims']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.kubernetes>['namespaces']
      >['persistent_volume_claims']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdNamespacesNamespacePersistentVolumeClaimsMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims',
    'POST',
  ] as const
}

export function getPostKubernetesIdNamespacesNamespacePersistentVolumeClaimsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['persistent_volume_claims']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdNamespacesNamespacePersistentVolumeClaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .persistent_volume_claims.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdNamespacesNamespacePersistentVolumeClaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.kubernetes>['namespaces']
                >['persistent_volume_claims']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.kubernetes>['namespaces']
              >['persistent_volume_claims']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.kubernetes>['namespaces']
              >['persistent_volume_claims']['post']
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
      getPostKubernetesIdNamespacesNamespacePersistentVolumeClaimsMutationOptions<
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

export function getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
  >[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['persistent_volume_claims']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .persistent_volume_claims(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespacePersistentVolumeClaimsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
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
                    ReturnType<typeof client.kubernetes>['namespaces']
                  >['persistent_volume_claims']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdNamespacesNamespacePodsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/pods',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespacePodsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespacePodsQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespacePodsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .pods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespacePods<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespacePodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespacePodsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteKubernetesIdNamespacesNamespacePodsNameMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/pods/{name}', 'DELETE'] as const
}

export function getDeleteKubernetesIdNamespacesNamespacePodsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKubernetesIdNamespacesNamespacePodsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .pods(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteKubernetesIdNamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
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
    const mutationDefaults = getDeleteKubernetesIdNamespacesNamespacePodsNameMutationOptions<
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

export function getKubernetesIdNamespacesNamespacePodsNameLogQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>['log']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/pods/{name}/log',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespacePodsNameLogQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['log']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['log']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>['log']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
          >['log']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespacePodsNameLogQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespacePodsNameLogQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .pods(params3)
        .log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespacePodsNameLog<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['log']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['log']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
                >['log']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespacePodsNameLogQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
      >['log']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespacePodsNameLogQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdNamespacesNamespacePodsNameRestartMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/pods/{name}/restart',
    'POST',
  ] as const
}

export function getPostKubernetesIdNamespacesNamespacePodsNameRestartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['restart']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
          >['restart']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['restart']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['restart']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdNamespacesNamespacePodsNameRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .pods(params3)
        .restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdNamespacesNamespacePodsNameRestart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['restart']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
                >['restart']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
              >['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
              >['restart']['post']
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
    const mutationDefaults = getPostKubernetesIdNamespacesNamespacePodsNameRestartMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceReplicasetsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/replicasets',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceReplicasetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceReplicasetsQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceReplicasetsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .replicasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceReplicasets<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceReplicasetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceReplicasetsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdNamespacesNamespaceResourceQuotasQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/resource_quotas',
    params,
    params2,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceResourceQuotasQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceResourceQuotasQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceResourceQuotasQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .resource_quotas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceResourceQuotas<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.kubernetes>['namespaces']
                >['resource_quotas']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceResourceQuotasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceResourceQuotasQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdNamespacesNamespaceSecretsMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/secrets', 'POST'] as const
}

export function getPostKubernetesIdNamespacesNamespaceSecretsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdNamespacesNamespaceSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdNamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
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
    const mutationDefaults = getPostKubernetesIdNamespacesNamespaceSecretsMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceSecretsSecretQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
    params,
    params2,
    params3,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceSecretsSecretQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceSecretsSecretQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceSecretsSecretQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .secrets(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceSecretsSecret<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceSecretsSecretQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceSecretsSecretQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdNamespacesNamespaceSecretsSecretMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}', 'PUT'] as const
}

export function getPutKubernetesIdNamespacesNamespaceSecretsSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdNamespacesNamespaceSecretsSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .secrets(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespacesNamespaceSecretsSecret<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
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
    const mutationDefaults = getPutKubernetesIdNamespacesNamespaceSecretsSecretMutationOptions<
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

export function getDeleteKubernetesIdNamespacesNamespaceSecretsSecretMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
    'DELETE',
  ] as const
}

export function getDeleteKubernetesIdNamespacesNamespaceSecretsSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKubernetesIdNamespacesNamespaceSecretsSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .secrets(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteKubernetesIdNamespacesNamespaceSecretsSecret<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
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
    const mutationDefaults = getDeleteKubernetesIdNamespacesNamespaceSecretsSecretMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
  >[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/service_accounts/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .service_accounts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceServiceAccountsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsMutationKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/service_accounts/{name}/image_pull_secrets',
    'PUT',
  ] as const
}

export function getPutKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['image_pull_secrets']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
          >['image_pull_secrets']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['image_pull_secrets']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['image_pull_secrets']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .service_accounts(params3)
        .image_pull_secrets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['image_pull_secrets']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
                >['image_pull_secrets']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
              >['image_pull_secrets']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
              >['image_pull_secrets']['put']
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
      getPutKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceServicesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/services',
    params,
    params2,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceServicesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceServicesQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceServicesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceServices<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceServicesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdNamespacesNamespaceServicesMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/services', 'PUT'] as const
}

export function getPutKubernetesIdNamespacesNamespaceServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdNamespacesNamespaceServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .services.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespacesNamespaceServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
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
    const mutationDefaults = getPutKubernetesIdNamespacesNamespaceServicesMutationOptions<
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

export function getPostKubernetesIdNamespacesNamespaceServicesMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/services', 'POST'] as const
}

export function getPostKubernetesIdNamespacesNamespaceServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdNamespacesNamespaceServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdNamespacesNamespaceServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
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
    const mutationDefaults = getPostKubernetesIdNamespacesNamespaceServicesMutationOptions<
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

export function getPutKubernetesIdNamespacesNamespaceSystemMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/system', 'PUT'] as const
}

export function getPutKubernetesIdNamespacesNamespaceSystemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdNamespacesNamespaceSystemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .system.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdNamespacesNamespaceSystem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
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
    const mutationDefaults = getPutKubernetesIdNamespacesNamespaceSystemMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceVolumesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/volumes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceVolumesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesNamespaceVolumesQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesNamespaceVolumesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces(params2)
        .volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesNamespaceVolumes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesNamespaceVolumesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesNamespaceVolumesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdNamespacesCountQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/namespaces/count', params] as const
}

export function getKubernetesIdNamespacesCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNamespacesCountQueryKey>
  >({
    queryKey: getKubernetesIdNamespacesCountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .namespaces.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNamespacesCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNamespacesCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNamespacesCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdNodesQueryKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/nodes', params] as const
}

export function getKubernetesIdNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNodesQueryKey>
  >({
    queryKey: getKubernetesIdNodesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['nodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKubernetesIdNodesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostKubernetesIdNodesNameDrainMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/nodes/{name}/drain', 'POST'] as const
}

export function getPostKubernetesIdNodesNameDrainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['nodes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdNodesNameDrainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .nodes(params2)
        .drain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdNodesNameDrain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['nodes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']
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
    const mutationDefaults = getPostKubernetesIdNodesNameDrainMutationOptions<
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

export function getKubernetesIdNodesLimitsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/nodes_limits', params] as const
}

export function getKubernetesIdNodesLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdNodesLimitsQueryKey>
  >({
    queryKey: getKubernetesIdNodesLimitsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .nodes_limits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdNodesLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdNodesLimitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdNodesLimitsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdPersistentVolumeClaimsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/persistent_volume_claims', params] as const
}

export function getKubernetesIdPersistentVolumeClaimsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdPersistentVolumeClaimsQueryKey>
  >({
    queryKey: getKubernetesIdPersistentVolumeClaimsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .persistent_volume_claims.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdPersistentVolumeClaims<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdPersistentVolumeClaimsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdPersistentVolumeClaimsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdPersistentVolumeClaimsDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/persistent_volume_claims/delete', 'POST'] as const
}

export function getPostKubernetesIdPersistentVolumeClaimsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdPersistentVolumeClaimsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .persistent_volume_claims.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdPersistentVolumeClaimsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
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
    const mutationDefaults = getPostKubernetesIdPersistentVolumeClaimsDeleteMutationOptions<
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

export function getPutKubernetesIdPersistentVolumeClaimsResizeMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/persistent_volume_claims/resize', 'PUT'] as const
}

export function getPutKubernetesIdPersistentVolumeClaimsResizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdPersistentVolumeClaimsResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .persistent_volume_claims.resize.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdPersistentVolumeClaimsResize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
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
    const mutationDefaults = getPutKubernetesIdPersistentVolumeClaimsResizeMutationOptions<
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

export function getKubernetesIdPersistentVolumesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/persistent_volumes', params] as const
}

export function getKubernetesIdPersistentVolumesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdPersistentVolumesQueryKey>
  >({
    queryKey: getKubernetesIdPersistentVolumesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .persistent_volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdPersistentVolumes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdPersistentVolumesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdPersistentVolumesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdPersistentVolumesNameQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/persistent_volumes/{name}', params, params2] as const
}

export function getKubernetesIdPersistentVolumesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdPersistentVolumesNameQueryKey>
  >({
    queryKey: getKubernetesIdPersistentVolumesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .persistent_volumes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdPersistentVolumesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdPersistentVolumesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdPersistentVolumesNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdPersistentVolumesDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/persistent_volumes/delete', 'POST'] as const
}

export function getPostKubernetesIdPersistentVolumesDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdPersistentVolumesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .persistent_volumes.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdPersistentVolumesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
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
    const mutationDefaults = getPostKubernetesIdPersistentVolumesDeleteMutationOptions<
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

export function getPutKubernetesIdPersistentVolumesReclaimPolicyMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/persistent_volumes/reclaim_policy', 'PUT'] as const
}

export function getPutKubernetesIdPersistentVolumesReclaimPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdPersistentVolumesReclaimPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .persistent_volumes.reclaim_policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdPersistentVolumesReclaimPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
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
    const mutationDefaults = getPutKubernetesIdPersistentVolumesReclaimPolicyMutationOptions<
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

export function getKubernetesIdPodsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['pods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/pods', params, keyArgs] as const
}

export function getKubernetesIdPodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['pods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdPodsQueryKey>
  >({
    queryKey: getKubernetesIdPodsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .pods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdPods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdPodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['pods']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKubernetesIdPodsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getKubernetesIdRbacEnabledQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/rbac_enabled', params] as const
}

export function getKubernetesIdRbacEnabledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdRbacEnabledQueryKey>
  >({
    queryKey: getKubernetesIdRbacEnabledQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .rbac_enabled.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdRbacEnabled<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdRbacEnabledQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdRbacEnabledQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdRoleBindingsDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/role_bindings/delete', 'POST'] as const
}

export function getPostKubernetesIdRoleBindingsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdRoleBindingsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .role_bindings.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdRoleBindingsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']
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
    const mutationDefaults = getPostKubernetesIdRoleBindingsDeleteMutationOptions<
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

export function getKubernetesIdRolebindingsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/rolebindings', params] as const
}

export function getKubernetesIdRolebindingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['rolebindings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdRolebindingsQueryKey>
  >({
    queryKey: getKubernetesIdRolebindingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .rolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdRolebindings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdRolebindingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['rolebindings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdRolebindingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdRolesQueryKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/roles', params] as const
}

export function getKubernetesIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdRolesQueryKey>
  >({
    queryKey: getKubernetesIdRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKubernetesIdRolesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostKubernetesIdRolesDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/roles/delete', 'POST'] as const
}

export function getPostKubernetesIdRolesDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdRolesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).roles.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdRolesDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>[1]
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
    const mutationDefaults = getPostKubernetesIdRolesDeleteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getKubernetesIdSecretsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['secrets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/secrets', params, keyArgs] as const
}

export function getKubernetesIdSecretsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['secrets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdSecretsQueryKey>
  >({
    queryKey: getKubernetesIdSecretsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .secrets.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdSecretsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.kubernetes>['secrets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getKubernetesIdSecretsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdSecretsCountQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/secrets/count', params] as const
}

export function getKubernetesIdSecretsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdSecretsCountQueryKey>
  >({
    queryKey: getKubernetesIdSecretsCountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .secrets.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdSecretsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdSecretsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdSecretsCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdServiceAccountsDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/service_accounts/delete', 'POST'] as const
}

export function getPostKubernetesIdServiceAccountsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdServiceAccountsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .service_accounts.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdServiceAccountsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']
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
    const mutationDefaults = getPostKubernetesIdServiceAccountsDeleteMutationOptions<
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

export function getKubernetesIdServiceaccountsQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/serviceaccounts', params] as const
}

export function getKubernetesIdServiceaccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdServiceaccountsQueryKey>
  >({
    queryKey: getKubernetesIdServiceaccountsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .serviceaccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdServiceaccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdServiceaccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdServiceaccountsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdServicesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/services', params, keyArgs] as const
}

export function getKubernetesIdServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['services']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdServicesQueryKey>
  >({
    queryKey: getKubernetesIdServicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['services']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdServicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdServicesCountQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/services/count', params] as const
}

export function getKubernetesIdServicesCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['services']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdServicesCountQueryKey>
  >({
    queryKey: getKubernetesIdServicesCountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .services.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdServicesCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdServicesCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['services']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdServicesCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostKubernetesIdServicesDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/services/delete', 'POST'] as const
}

export function getPostKubernetesIdServicesDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['services']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['services']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.kubernetes>['services']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdServicesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kubernetes(params).services.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdServicesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['services']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.kubernetes>['services']['delete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['services']['delete']['post']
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
    const mutationDefaults = getPostKubernetesIdServicesDeleteMutationOptions<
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

export function getKubernetesIdStorageClassesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/storage_classes', params] as const
}

export function getKubernetesIdStorageClassesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdStorageClassesQueryKey>
  >({
    queryKey: getKubernetesIdStorageClassesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .storage_classes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdStorageClasses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdStorageClassesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdStorageClassesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdStorageClassesNameQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/storage_classes/{name}', params, params2] as const
}

export function getKubernetesIdStorageClassesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdStorageClassesNameQueryKey>
  >({
    queryKey: getKubernetesIdStorageClassesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .storage_classes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdStorageClassesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdStorageClassesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdStorageClassesNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutKubernetesIdStorageClassesNameDefaultMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/storage_classes/{name}/default', 'PUT'] as const
}

export function getPutKubernetesIdStorageClassesNameDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKubernetesIdStorageClassesNameDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .storage_classes(params2)
        .default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKubernetesIdStorageClassesNameDefault<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.kubernetes>['storage_classes']
                >['default']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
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
    const mutationDefaults = getPutKubernetesIdStorageClassesNameDefaultMutationOptions<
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

export function getPostKubernetesIdStorageClassesDeleteMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/storage_classes/delete', 'POST'] as const
}

export function getPostKubernetesIdStorageClassesDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kubernetes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKubernetesIdStorageClassesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .kubernetes(params)
        .storage_classes.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKubernetesIdStorageClassesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']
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
    const mutationDefaults = getPostKubernetesIdStorageClassesDeleteMutationOptions<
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

export function getKubernetesIdVersionQueryKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/version', params] as const
}

export function getKubernetesIdVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['version']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdVersionQueryKey>
  >({
    queryKey: getKubernetesIdVersionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .version.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['version']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdVersionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdVolumesQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/volumes', params, keyArgs] as const
}

export function getKubernetesIdVolumesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdVolumesQueryKey>
  >({
    queryKey: getKubernetesIdVolumesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdVolumes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdVolumesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdVolumesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdVolumesNamespaceVolumeQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['volumes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/volumes/{namespace}/{volume}',
    params,
    params2,
    params3,
  ] as const
}

export function getKubernetesIdVolumesNamespaceVolumeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['volumes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdVolumesNamespaceVolumeQueryKey>
  >({
    queryKey: getKubernetesIdVolumesNamespaceVolumeQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .volumes(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdVolumesNamespaceVolume<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  params2: () => Parameters<ReturnType<typeof client.kubernetes>['volumes']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdVolumesNamespaceVolumeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdVolumesNamespaceVolumeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesIdVolumesCountQueryKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/volumes/count', params] as const
}

export function getKubernetesIdVolumesCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesIdVolumesCountQueryKey>
  >({
    queryKey: getKubernetesIdVolumesCountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kubernetes(params)
        .volumes.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesIdVolumesCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.kubernetes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesIdVolumesCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getKubernetesIdVolumesCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKubernetesConfigQueryKey(
  options?: Parameters<typeof client.kubernetes.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/config', keyArgs] as const
}

export function getKubernetesConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.kubernetes.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kubernetes.config.get>>['error'], null>,
>(options?: Parameters<typeof client.kubernetes.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kubernetes.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKubernetesConfigQueryKey>
  >({
    queryKey: getKubernetesConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kubernetes.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKubernetesConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.kubernetes.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kubernetes.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.kubernetes.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getKubernetesConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kubernetes.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKubernetesConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLdapCheckMutationKey() {
  return ['ldap', '/ldap/check', 'POST'] as const
}

export function getPostLdapCheckMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ldap.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ldap.check.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ldap.check.post>[0]
      options?: Parameters<typeof client.ldap.check.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLdapCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ldap.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLdapCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.ldap.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ldap.check.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ldap.check.post>[0]
            options?: Parameters<typeof client.ldap.check.post>[1]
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
    const mutationDefaults = getPostLdapCheckMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMotdQueryKey() {
  return ['motd', '/motd'] as const
}

export function getMotdQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.motd.get>>['error'], null>,
>(options?: Parameters<typeof client.motd.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMotdQueryKey>
  >({
    queryKey: getMotdQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.motd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMotd<
  TData = Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.motd.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMotdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.motd.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMotdQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRegistriesQueryKey() {
  return ['registries', '/registries'] as const
}

export function getRegistriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registries.get>>['error'], null>,
>(options?: Parameters<typeof client.registries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegistriesQueryKey>
  >({
    queryKey: getRegistriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.registries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRegistries<
  TData = Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRegistriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRegistriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRegistriesMutationKey() {
  return ['registries', '/registries', 'POST'] as const
}

export function getPostRegistriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.registries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.registries.post>[0]
      options?: Parameters<typeof client.registries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRegistries<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.registries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.registries.post>[0]
            options?: Parameters<typeof client.registries.post>[1]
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
    const mutationDefaults = getPostRegistriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRegistriesIdQueryKey(params: Parameters<typeof client.registries>[0]) {
  return ['registries', '/registries/{id}', params] as const
}

export function getRegistriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.registries>[0],
  options?: Parameters<ReturnType<typeof client.registries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRegistriesIdQueryKey>
  >({
    queryKey: getRegistriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .registries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRegistriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.registries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRegistriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRegistriesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutRegistriesIdMutationKey() {
  return ['registries', '/registries/{id}', 'PUT'] as const
}

export function getPutRegistriesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registries>['put']>[0]
      options?: Parameters<ReturnType<typeof client.registries>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRegistriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registries(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRegistriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.registries>['put']>[0]
            options?: Parameters<ReturnType<typeof client.registries>['put']>[1]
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
    const mutationDefaults = getPutRegistriesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRegistriesIdMutationKey() {
  return ['registries', '/registries/{id}', 'DELETE'] as const
}

export function getDeleteRegistriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.registries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.registries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRegistriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRegistriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.registries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.registries>['delete']>[1]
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
    const mutationDefaults = getDeleteRegistriesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRegistriesIdConfigureMutationKey() {
  return ['registries', '/registries/{id}/configure', 'POST'] as const
}

export function getPostRegistriesIdConfigureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['configure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.registries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registries>['configure']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registries>['configure']['post']>[0]
      options?: Parameters<ReturnType<typeof client.registries>['configure']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistriesIdConfigureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registries(params).configure.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRegistriesIdConfigure<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['configure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.registries>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['configure']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.registries>['configure']['post']>[0]
            options?: Parameters<ReturnType<typeof client.registries>['configure']['post']>[1]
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
    const mutationDefaults = getPostRegistriesIdConfigureMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRegistriesPingMutationKey() {
  return ['registries', '/registries/ping', 'POST'] as const
}

export function getPostRegistriesPingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.registries.ping.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.registries.ping.post>[0]
      options?: Parameters<typeof client.registries.ping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistriesPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registries.ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRegistriesPing<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.registries.ping.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.registries.ping.post>[0]
            options?: Parameters<typeof client.registries.ping.post>[1]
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
    const mutationDefaults = getPostRegistriesPingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostResourceControlsMutationKey() {
  return ['resource_controls', '/resource_controls', 'POST'] as const
}

export function getPostResourceControlsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resource_controls.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resource_controls.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resource_controls.post>[0]
      options?: Parameters<typeof client.resource_controls.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourceControlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resource_controls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostResourceControls<
  TError = Exclude<Awaited<ReturnType<typeof client.resource_controls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.resource_controls.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.resource_controls.post>[0]
            options?: Parameters<typeof client.resource_controls.post>[1]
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
    const mutationDefaults = getPostResourceControlsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutResourceControlsIdMutationKey() {
  return ['resource_controls', '/resource_controls/{id}', 'PUT'] as const
}

export function getPutResourceControlsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_controls>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resource_controls>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resource_controls>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resource_controls>['put']>[0]
      options?: Parameters<ReturnType<typeof client.resource_controls>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutResourceControlsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resource_controls(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutResourceControlsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_controls>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.resource_controls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resource_controls>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.resource_controls>['put']>[0]
            options?: Parameters<ReturnType<typeof client.resource_controls>['put']>[1]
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
    const mutationDefaults = getPutResourceControlsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteResourceControlsIdMutationKey() {
  return ['resource_controls', '/resource_controls/{id}', 'DELETE'] as const
}

export function getDeleteResourceControlsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_controls>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resource_controls>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resource_controls>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.resource_controls>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.resource_controls>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteResourceControlsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resource_controls(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteResourceControlsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_controls>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.resource_controls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resource_controls>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.resource_controls>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.resource_controls>['delete']>[1]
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
    const mutationDefaults = getDeleteResourceControlsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRestoreMutationKey() {
  return ['restore', '/restore', 'POST'] as const
}

export function getPostRestoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.restore.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.restore.post>[0]
      options?: Parameters<typeof client.restore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestore<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.restore.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.restore.post>[0]
            options?: Parameters<typeof client.restore.post>[1]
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
    const mutationDefaults = getPostRestoreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRolesQueryKey() {
  return ['roles', '/roles'] as const
}

export function getRolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesQueryKey>
  >({
    queryKey: getRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRolesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSettingsQueryKey() {
  return ['settings', '/settings'] as const
}

export function getSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsQueryKey>
  >({
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutSettingsMutationKey() {
  return ['settings', '/settings', 'PUT'] as const
}

export function getPutSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.put>[0]
      options?: Parameters<typeof client.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.put>[0]
            options?: Parameters<typeof client.settings.put>[1]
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
    const mutationDefaults = getPutSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSettingsPublicQueryKey() {
  return ['settings', '/settings/public'] as const
}

export function getSettingsPublicQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.public.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.public.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsPublicQueryKey>
  >({
    queryKey: getSettingsPublicQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.public.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsPublic<
  TData = Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.public.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsPublicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.public.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsPublicQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSslQueryKey() {
  return ['ssl', '/ssl'] as const
}

export function getSslQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ssl.get>>['error'], null>,
>(options?: Parameters<typeof client.ssl.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSslQueryKey>
  >({
    queryKey: getSslQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ssl.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSsl<
  TData = Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ssl.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSslQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ssl.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSslQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutSslMutationKey() {
  return ['ssl', '/ssl', 'PUT'] as const
}

export function getPutSslMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ssl.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ssl.put>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.ssl.put>[0]; options?: Parameters<typeof client.ssl.put>[1] },
    TOnMutateResult
  >({
    mutationKey: getPutSslMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ssl.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSsl<
  TError = Exclude<Awaited<ReturnType<typeof client.ssl.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ssl.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ssl.put>[0]
            options?: Parameters<typeof client.ssl.put>[1]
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
    const mutationDefaults = getPutSslMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStacksQueryKey(options?: Parameters<typeof client.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stacks', '/stacks', keyArgs] as const
}

export function getStacksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(options?: Parameters<typeof client.stacks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStacksQueryKey>
  >({
    queryKey: getStacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStacks<
  TData = Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stacks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStacksIdQueryKey(params: Parameters<typeof client.stacks>[0]) {
  return ['stacks', '/stacks/{id}', params] as const
}

export function getStacksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: Parameters<ReturnType<typeof client.stacks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStacksIdQueryKey>
  >({
    queryKey: getStacksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stacks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStacksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStacksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStacksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutStacksIdMutationKey() {
  return ['stacks', '/stacks/{id}', 'PUT'] as const
}

export function getPutStacksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stacks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.stacks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStacksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.stacks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['put']>[1]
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
    const mutationDefaults = getPutStacksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteStacksIdMutationKey() {
  return ['stacks', '/stacks/{id}', 'DELETE'] as const
}

export function getDeleteStacksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
      options: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStacksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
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
    const mutationDefaults = getDeleteStacksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutStacksIdAssociateMutationKey() {
  return ['stacks', '/stacks/{id}/associate', 'PUT'] as const
}

export function getPutStacksIdAssociateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['associate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['associate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stacks>['associate']['put']>[0]
      options: Parameters<ReturnType<typeof client.stacks>['associate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStacksIdAssociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).associate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutStacksIdAssociate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['associate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['associate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.stacks>['associate']['put']>[0]
            options: Parameters<ReturnType<typeof client.stacks>['associate']['put']>[1]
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
    const mutationDefaults = getPutStacksIdAssociateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStacksIdFileQueryKey(params: Parameters<typeof client.stacks>[0]) {
  return ['stacks', '/stacks/{id}/file', params] as const
}

export function getStacksIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: Parameters<ReturnType<typeof client.stacks>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStacksIdFileQueryKey>
  >({
    queryKey: getStacksIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stacks(params)
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStacksIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStacksIdFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stacks>['file']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStacksIdFileQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostStacksIdGitMutationKey() {
  return ['stacks', '/stacks/{id}/git', 'POST'] as const
}

export function getPostStacksIdGitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stacks>['git']['post']>[0]
      options?: Parameters<ReturnType<typeof client.stacks>['git']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksIdGitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).git.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksIdGit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.stacks>['git']['post']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['git']['post']>[1]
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
    const mutationDefaults = getPostStacksIdGitMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutStacksIdGitRedeployMutationKey() {
  return ['stacks', '/stacks/{id}/git/redeploy', 'PUT'] as const
}

export function getPutStacksIdGitRedeployMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['redeploy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['redeploy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stacks>['git']['redeploy']['put']>[0]
      options?: Parameters<ReturnType<typeof client.stacks>['git']['redeploy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStacksIdGitRedeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).git.redeploy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutStacksIdGitRedeploy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['redeploy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['redeploy']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.stacks>['git']['redeploy']['put']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['git']['redeploy']['put']>[1]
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
    const mutationDefaults = getPutStacksIdGitRedeployMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStacksIdMigrateMutationKey() {
  return ['stacks', '/stacks/{id}/migrate', 'POST'] as const
}

export function getPostStacksIdMigrateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['migrate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['migrate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stacks>['migrate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.stacks>['migrate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksIdMigrateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).migrate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksIdMigrate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['migrate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['migrate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.stacks>['migrate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['migrate']['post']>[1]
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
    const mutationDefaults = getPostStacksIdMigrateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStacksIdStartMutationKey() {
  return ['stacks', '/stacks/{id}/start', 'POST'] as const
}

export function getPostStacksIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stacks>['start']['post']>[0]
      options: Parameters<ReturnType<typeof client.stacks>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['start']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.stacks>['start']['post']>[0]
            options: Parameters<ReturnType<typeof client.stacks>['start']['post']>[1]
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
    const mutationDefaults = getPostStacksIdStartMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStacksIdStopMutationKey() {
  return ['stacks', '/stacks/{id}/stop', 'POST'] as const
}

export function getPostStacksIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stacks>['stop']['post']>[0]
      options: Parameters<ReturnType<typeof client.stacks>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.stacks>['stop']['post']>[0]
            options: Parameters<ReturnType<typeof client.stacks>['stop']['post']>[1]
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
    const mutationDefaults = getPostStacksIdStopMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStacksCreateKubernetesRepositoryMutationKey() {
  return ['stacks', '/stacks/create/kubernetes/repository', 'POST'] as const
}

export function getPostStacksCreateKubernetesRepositoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.kubernetes.repository.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.create.kubernetes.repository.post>[0]
      options: Parameters<typeof client.stacks.create.kubernetes.repository.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksCreateKubernetesRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.create.kubernetes.repository.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksCreateKubernetesRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stacks.create.kubernetes.repository.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.create.kubernetes.repository.post>[0]
            options: Parameters<typeof client.stacks.create.kubernetes.repository.post>[1]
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
    const mutationDefaults = getPostStacksCreateKubernetesRepositoryMutationOptions<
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

export function getPostStacksCreateKubernetesStringMutationKey() {
  return ['stacks', '/stacks/create/kubernetes/string', 'POST'] as const
}

export function getPostStacksCreateKubernetesStringMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.kubernetes.string.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.create.kubernetes.string.post>[0]
      options: Parameters<typeof client.stacks.create.kubernetes.string.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksCreateKubernetesStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.create.kubernetes.string.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksCreateKubernetesString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stacks.create.kubernetes.string.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.create.kubernetes.string.post>[0]
            options: Parameters<typeof client.stacks.create.kubernetes.string.post>[1]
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
    const mutationDefaults = getPostStacksCreateKubernetesStringMutationOptions<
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

export function getPostStacksCreateKubernetesUrlMutationKey() {
  return ['stacks', '/stacks/create/kubernetes/url', 'POST'] as const
}

export function getPostStacksCreateKubernetesUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.url.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.kubernetes.url.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.create.kubernetes.url.post>[0]
      options: Parameters<typeof client.stacks.create.kubernetes.url.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksCreateKubernetesUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.create.kubernetes.url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksCreateKubernetesUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.url.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stacks.create.kubernetes.url.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.create.kubernetes.url.post>[0]
            options: Parameters<typeof client.stacks.create.kubernetes.url.post>[1]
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
    const mutationDefaults = getPostStacksCreateKubernetesUrlMutationOptions<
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

export function getPostStacksCreateStandaloneFileMutationKey() {
  return ['stacks', '/stacks/create/standalone/file', 'POST'] as const
}

export function getPostStacksCreateStandaloneFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.file.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.standalone.file.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.create.standalone.file.post>[0]
      options: Parameters<typeof client.stacks.create.standalone.file.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksCreateStandaloneFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.create.standalone.file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksCreateStandaloneFile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.file.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stacks.create.standalone.file.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.create.standalone.file.post>[0]
            options: Parameters<typeof client.stacks.create.standalone.file.post>[1]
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
    const mutationDefaults = getPostStacksCreateStandaloneFileMutationOptions<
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

export function getPostStacksCreateStandaloneRepositoryMutationKey() {
  return ['stacks', '/stacks/create/standalone/repository', 'POST'] as const
}

export function getPostStacksCreateStandaloneRepositoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.standalone.repository.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.create.standalone.repository.post>[0]
      options: Parameters<typeof client.stacks.create.standalone.repository.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksCreateStandaloneRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.create.standalone.repository.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksCreateStandaloneRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stacks.create.standalone.repository.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.create.standalone.repository.post>[0]
            options: Parameters<typeof client.stacks.create.standalone.repository.post>[1]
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
    const mutationDefaults = getPostStacksCreateStandaloneRepositoryMutationOptions<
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

export function getPostStacksCreateStandaloneStringMutationKey() {
  return ['stacks', '/stacks/create/standalone/string', 'POST'] as const
}

export function getPostStacksCreateStandaloneStringMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.standalone.string.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.create.standalone.string.post>[0]
      options: Parameters<typeof client.stacks.create.standalone.string.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksCreateStandaloneStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.create.standalone.string.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksCreateStandaloneString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stacks.create.standalone.string.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.create.standalone.string.post>[0]
            options: Parameters<typeof client.stacks.create.standalone.string.post>[1]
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
    const mutationDefaults = getPostStacksCreateStandaloneStringMutationOptions<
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

export function getPostStacksCreateSwarmFileMutationKey() {
  return ['stacks', '/stacks/create/swarm/file', 'POST'] as const
}

export function getPostStacksCreateSwarmFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.create.swarm.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.swarm.file.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.create.swarm.file.post>[0]
      options: Parameters<typeof client.stacks.create.swarm.file.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksCreateSwarmFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.create.swarm.file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksCreateSwarmFile<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.create.swarm.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stacks.create.swarm.file.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.create.swarm.file.post>[0]
            options: Parameters<typeof client.stacks.create.swarm.file.post>[1]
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
    const mutationDefaults = getPostStacksCreateSwarmFileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStacksCreateSwarmRepositoryMutationKey() {
  return ['stacks', '/stacks/create/swarm/repository', 'POST'] as const
}

export function getPostStacksCreateSwarmRepositoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.swarm.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.swarm.repository.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.create.swarm.repository.post>[0]
      options: Parameters<typeof client.stacks.create.swarm.repository.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksCreateSwarmRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.create.swarm.repository.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksCreateSwarmRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.swarm.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stacks.create.swarm.repository.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.create.swarm.repository.post>[0]
            options: Parameters<typeof client.stacks.create.swarm.repository.post>[1]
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
    const mutationDefaults = getPostStacksCreateSwarmRepositoryMutationOptions<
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

export function getPostStacksCreateSwarmStringMutationKey() {
  return ['stacks', '/stacks/create/swarm/string', 'POST'] as const
}

export function getPostStacksCreateSwarmStringMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.swarm.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.swarm.string.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.create.swarm.string.post>[0]
      options: Parameters<typeof client.stacks.create.swarm.string.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksCreateSwarmStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.create.swarm.string.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksCreateSwarmString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.swarm.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stacks.create.swarm.string.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.create.swarm.string.post>[0]
            options: Parameters<typeof client.stacks.create.swarm.string.post>[1]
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
    const mutationDefaults = getPostStacksCreateSwarmStringMutationOptions<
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

export function getDeleteStacksNameNameMutationKey() {
  return ['stacks', '/stacks/name/{name}', 'DELETE'] as const
}

export function getDeleteStacksNameNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks.name>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks.name>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks.name>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stacks.name>['delete']>[0]
      options: Parameters<ReturnType<typeof client.stacks.name>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStacksNameNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.name(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteStacksNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks.name>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks.name>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks.name>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.stacks.name>['delete']>[0]
            options: Parameters<ReturnType<typeof client.stacks.name>['delete']>[1]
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
    const mutationDefaults = getDeleteStacksNameNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStacksWebhooksWebhookIDMutationKey() {
  return ['stacks', '/stacks/webhooks/{webhookID}', 'POST'] as const
}

export function getPostStacksWebhooksWebhookIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks.webhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks.webhooks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stacks.webhooks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.stacks.webhooks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksWebhooksWebhookIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.webhooks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStacksWebhooksWebhookID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks.webhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stacks.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks.webhooks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.stacks.webhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.stacks.webhooks>['post']>[1]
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
    const mutationDefaults = getPostStacksWebhooksWebhookIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemNodesQueryKey() {
  return ['system', '/system/nodes'] as const
}

export function getSystemNodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.system.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemNodesQueryKey>
  >({
    queryKey: getSystemNodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemNodes<
  TData = Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.nodes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.nodes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemNodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSystemStatusQueryKey() {
  return ['system', '/system/status'] as const
}

export function getSystemStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.status.get>>['error'], null>,
>(options?: Parameters<typeof client.system.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemStatusQueryKey>
  >({
    queryKey: getSystemStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemStatus<
  TData = Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSystemUpgradeMutationKey() {
  return ['system', '/system/upgrade', 'POST'] as const
}

export function getPostSystemUpgradeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.upgrade.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.upgrade.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.system.upgrade.post>[0]
      options?: Parameters<typeof client.system.upgrade.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemUpgradeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.upgrade.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemUpgrade<
  TError = Exclude<Awaited<ReturnType<typeof client.system.upgrade.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.system.upgrade.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.system.upgrade.post>[0]
            options?: Parameters<typeof client.system.upgrade.post>[1]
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
    const mutationDefaults = getPostSystemUpgradeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSystemVersionQueryKey() {
  return ['system', '/system/version'] as const
}

export function getSystemVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.version.get>>['error'], null>,
>(options?: Parameters<typeof client.system.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemVersionQueryKey>
  >({
    queryKey: getSystemVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemVersion<
  TData = Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTagsQueryKey() {
  return ['tags', '/tags'] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsQueryKey>
  >({
    queryKey: getTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsMutationKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function getPostTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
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
    const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTagsIdMutationKey() {
  return ['tags', '/tags/{id}', 'DELETE'] as const
}

export function getDeleteTagsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTagsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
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
    const mutationDefaults = getDeleteTagsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTeamMembershipsQueryKey() {
  return ['team_memberships', '/team_memberships'] as const
}

export function getTeamMembershipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(options?: Parameters<typeof client.team_memberships.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamMembershipsQueryKey>
  >({
    queryKey: getTeamMembershipsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.team_memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTeamMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTeamMembershipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team_memberships.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamMembershipsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTeamMembershipsMutationKey() {
  return ['team_memberships', '/team_memberships', 'POST'] as const
}

export function getPostTeamMembershipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.team_memberships.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.team_memberships.post>[0]
      options?: Parameters<typeof client.team_memberships.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team_memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTeamMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.team_memberships.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.team_memberships.post>[0]
            options?: Parameters<typeof client.team_memberships.post>[1]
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
    const mutationDefaults = getPostTeamMembershipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutTeamMembershipsIdMutationKey() {
  return ['team_memberships', '/team_memberships/{id}', 'PUT'] as const
}

export function getPutTeamMembershipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.team_memberships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team_memberships>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.team_memberships>['put']>[0]
      options?: Parameters<ReturnType<typeof client.team_memberships>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamMembershipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team_memberships(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTeamMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.team_memberships>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team_memberships>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.team_memberships>['put']>[0]
            options?: Parameters<ReturnType<typeof client.team_memberships>['put']>[1]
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
    const mutationDefaults = getPutTeamMembershipsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTeamMembershipsIdMutationKey() {
  return ['team_memberships', '/team_memberships/{id}', 'DELETE'] as const
}

export function getDeleteTeamMembershipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.team_memberships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.team_memberships>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.team_memberships>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.team_memberships>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamMembershipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.team_memberships(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTeamMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.team_memberships>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team_memberships>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.team_memberships>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.team_memberships>['delete']>[1]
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
    const mutationDefaults = getDeleteTeamMembershipsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTeamsQueryKey(options?: Parameters<typeof client.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams', keyArgs] as const
}

export function getTeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsQueryKey>
  >({
    queryKey: getTeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTeamsMutationKey() {
  return ['teams', '/teams', 'POST'] as const
}

export function getPostTeamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.teams.post>[0]
      options?: Parameters<typeof client.teams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.teams.post>[0]
            options?: Parameters<typeof client.teams.post>[1]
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
    const mutationDefaults = getPostTeamsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTeamsIdQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{id}', params] as const
}

export function getTeamsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsIdQueryKey>
  >({
    queryKey: getTeamsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTeamsIdMutationKey() {
  return ['teams', '/teams/{id}', 'PUT'] as const
}

export function getPutTeamsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['put']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTeamsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.teams>['put']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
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
    const mutationDefaults = getPutTeamsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTeamsIdMutationKey() {
  return ['teams', '/teams/{id}', 'DELETE'] as const
}

export function getDeleteTeamsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.teams>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTeamsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.teams>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['delete']>[1]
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
    const mutationDefaults = getDeleteTeamsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTeamsIdMembershipsQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{id}/memberships', params] as const
}

export function getTeamsIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsIdMembershipsQueryKey>
  >({
    queryKey: getTeamsIdMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsIdMembershipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsIdMembershipsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTemplatesQueryKey() {
  return ['templates', '/templates'] as const
}

export function getTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesQueryKey>
  >({
    queryKey: getTemplatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTemplatesIdFileMutationKey() {
  return ['templates', '/templates/{id}/file', 'POST'] as const
}

export function getPostTemplatesIdFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['file']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.templates>['file']['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['file']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['file']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.templates>['file']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['file']['post']>[1]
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
    const mutationDefaults = getPostTemplatesIdFileMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesHelmQueryKey(options: Parameters<typeof client.templates.helm.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/helm', keyArgs] as const
}

export function getTemplatesHelmQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.helm.get>>['error'], null>,
>(options: Parameters<typeof client.templates.helm.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesHelmQueryKey>
  >({
    queryKey: getTemplatesHelmQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.helm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesHelm<
  TData = Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.helm.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesHelmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.templates.helm.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTemplatesHelmQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTemplatesHelmCommandQueryKey(
  params: Parameters<typeof client.templates.helm>[0],
  options: Parameters<ReturnType<typeof client.templates.helm>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/helm/{command}', params, keyArgs] as const
}

export function getTemplatesHelmCommandQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates.helm>[0],
  options: Parameters<ReturnType<typeof client.templates.helm>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesHelmCommandQueryKey>
  >({
    queryKey: getTemplatesHelmCommandQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates
        .helm(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesHelmCommand<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates.helm>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesHelmCommandQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.templates.helm>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTemplatesHelmCommandQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUploadTlsCertificateMutationKey() {
  return ['upload', '/upload/tls/{certificate}', 'POST'] as const
}

export function getPostUploadTlsCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.upload.tls>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.upload.tls>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.upload.tls>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.upload.tls>['post']>[0]
      options?: Parameters<ReturnType<typeof client.upload.tls>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadTlsCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.upload.tls(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUploadTlsCertificate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.upload.tls>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.upload.tls>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.upload.tls>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.upload.tls>['post']>[0]
            options?: Parameters<ReturnType<typeof client.upload.tls>['post']>[1]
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
    const mutationDefaults = getPostUploadTlsCertificateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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
    const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function getUsersIdQueryOptions<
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
    ReturnType<typeof getUsersIdQueryKey>
  >({
    queryKey: getUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutUsersIdMutationKey() {
  return ['users', '/users/{id}', 'PUT'] as const
}

export function getPutUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['put']>[1]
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
    const mutationDefaults = getPutUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersIdMutationKey() {
  return ['users', '/users/{id}', 'DELETE'] as const
}

export function getDeleteUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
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
    const mutationDefaults = getDeleteUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersIdEffectiveAccessQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/effective-access', params] as const
}

export function getUsersIdEffectiveAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['effective-access']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdEffectiveAccessQueryKey>
  >({
    queryKey: getUsersIdEffectiveAccessQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        ['effective-access'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIdEffectiveAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdEffectiveAccessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['effective-access']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdEffectiveAccessQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersIdHelmRepositoriesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/helm/repositories', params] as const
}

export function getUsersIdHelmRepositoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdHelmRepositoriesQueryKey>
  >({
    queryKey: getUsersIdHelmRepositoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .helm.repositories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIdHelmRepositories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdHelmRepositoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdHelmRepositoriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersIdHelmRepositoriesMutationKey() {
  return ['users', '/users/{id}/helm/repositories', 'POST'] as const
}

export function getPostUsersIdHelmRepositoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['helm']['repositories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdHelmRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).helm.repositories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersIdHelmRepositories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['helm']['repositories']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['post']>[1]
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
    const mutationDefaults = getPostUsersIdHelmRepositoriesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersIdHelmRepositoriesRepositoryIDMutationKey() {
  return ['users', '/users/{id}/helm/repositories/{repositoryID}', 'DELETE'] as const
}

export function getDeleteUsersIdHelmRepositoriesRepositoryIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['helm']['repositories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdHelmRepositoriesRepositoryIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .helm.repositories(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersIdHelmRepositoriesRepositoryID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['helm']['repositories']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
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
    const mutationDefaults = getDeleteUsersIdHelmRepositoriesRepositoryIDMutationOptions<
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

export function getUsersIdMembershipsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/memberships', params] as const
}

export function getUsersIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdMembershipsQueryKey>
  >({
    queryKey: getUsersIdMembershipsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdMembershipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdMembershipsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutUsersIdPasswdMutationKey() {
  return ['users', '/users/{id}/passwd', 'PUT'] as const
}

export function getPutUsersIdPasswdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['passwd']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['passwd']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['passwd']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['passwd']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdPasswdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).passwd.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersIdPasswd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['passwd']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['passwd']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['passwd']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['passwd']['put']>[1]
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
    const mutationDefaults = getPutUsersIdPasswdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersIdTokensQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/tokens', params] as const
}

export function getUsersIdTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdTokensQueryKey>
  >({
    queryKey: getUsersIdTokensQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersIdTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['tokens']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdTokensQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersIdTokensMutationKey() {
  return ['users', '/users/{id}/tokens', 'POST'] as const
}

export function getPostUsersIdTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['tokens']['post']>[1]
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
    const mutationDefaults = getPostUsersIdTokensMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersIdTokensKeyIDMutationKey() {
  return ['users', '/users/{id}/tokens/{keyID}', 'DELETE'] as const
}

export function getDeleteUsersIdTokensKeyIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tokens']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdTokensKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).tokens(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersIdTokensKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>[1]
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
    const mutationDefaults = getDeleteUsersIdTokensKeyIDMutationOptions<TError, TOnMutateResult>(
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

export function getUsersAdminCheckQueryKey() {
  return ['users', '/users/admin/check'] as const
}

export function getUsersAdminCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.admin.check.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.admin.check.get>>['error'], null>,
>(options?: Parameters<typeof client.users.admin.check.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.admin.check.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersAdminCheckQueryKey>
  >({
    queryKey: getUsersAdminCheckQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.admin.check.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsersAdminCheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.admin.check.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.admin.check.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.admin.check.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersAdminCheckQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.admin.check.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersAdminCheckQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersAdminInitMutationKey() {
  return ['users', '/users/admin/init', 'POST'] as const
}

export function getPostUsersAdminInitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.admin.init.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.admin.init.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.admin.init.post>[0]
      options?: Parameters<typeof client.users.admin.init.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersAdminInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.admin.init.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersAdminInit<
  TError = Exclude<Awaited<ReturnType<typeof client.users.admin.init.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.admin.init.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.admin.init.post>[0]
            options?: Parameters<typeof client.users.admin.init.post>[1]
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
    const mutationDefaults = getPostUsersAdminInitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
    const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'PUT'] as const
}

export function getPutWebhooksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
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
    const mutationDefaults = getPutWebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'POST'] as const
}

export function getPostWebhooksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['post']>[1]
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
    const mutationDefaults = getPostWebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteWebhooksIdMutationOptions<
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
    mutationKey: getDeleteWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWebsocketAttachQueryKey(
  options: Parameters<typeof client.websocket.attach.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/attach', keyArgs] as const
}

export function getWebsocketAttachQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.attach.get>>['error'], null>,
>(options: Parameters<typeof client.websocket.attach.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebsocketAttachQueryKey>
  >({
    queryKey: getWebsocketAttachQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.websocket.attach.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebsocketAttach<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.attach.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWebsocketAttachQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.websocket.attach.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWebsocketAttachQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWebsocketExecQueryKey(options: Parameters<typeof client.websocket.exec.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/exec', keyArgs] as const
}

export function getWebsocketExecQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.exec.get>>['error'], null>,
>(options: Parameters<typeof client.websocket.exec.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebsocketExecQueryKey>
  >({
    queryKey: getWebsocketExecQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.websocket.exec.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebsocketExec<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.exec.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWebsocketExecQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.websocket.exec.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWebsocketExecQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWebsocketKubernetesShellQueryKey(
  options: Parameters<(typeof client.websocket)['kubernetes-shell']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/kubernetes-shell', keyArgs] as const
}

export function getWebsocketKubernetesShellQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.websocket)['kubernetes-shell']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebsocketKubernetesShellQueryKey>
  >({
    queryKey: getWebsocketKubernetesShellQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.websocket['kubernetes-shell'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebsocketKubernetesShell<
  TData = Extract<
    Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebsocketKubernetesShellQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.websocket)['kubernetes-shell']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWebsocketKubernetesShellQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWebsocketPodQueryKey(options: Parameters<typeof client.websocket.pod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/pod', keyArgs] as const
}

export function getWebsocketPodQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.pod.get>>['error'], null>,
>(options: Parameters<typeof client.websocket.pod.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebsocketPodQueryKey>
  >({
    queryKey: getWebsocketPodQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.websocket.pod.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebsocketPod<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.pod.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWebsocketPodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.websocket.pod.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWebsocketPodQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
