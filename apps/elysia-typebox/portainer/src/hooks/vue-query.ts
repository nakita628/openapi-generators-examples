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

export function usePostAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.post>[0]
            options?: Parameters<typeof client.auth.post>[1]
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
  const mutationDefaults = getPostAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.auth.logout.post>[0]
            options?: Parameters<typeof client.auth.logout.post>[1]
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
  const mutationDefaults = getPostAuthLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthOauthValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthOauthValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostBackup<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.backup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.backup.post>[0]
            options?: Parameters<typeof client.backup.post>[1]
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
  const mutationDefaults = getPostBackupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomTemplatesQueryKey(
  options: Parameters<typeof client.custom_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_templates', '/custom_templates', keyArgs] as const
}

export function getCustomTemplatesQueryOptions(
  options: Parameters<typeof client.custom_templates.get>[0],
) {
  return {
    queryKey: getCustomTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.custom_templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.custom_templates.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
          ReturnType<typeof getCustomTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.custom_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.custom_templates.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCustomTemplatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>,
) {
  return ['custom_templates', '/custom_templates/{id}', toValue(params)] as const
}

export function getCustomTemplatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.custom_templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomTemplatesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .custom_templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomTemplatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomTemplatesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .custom_templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>) {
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
      const { data, error } = await client.custom_templates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomTemplatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>) {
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
      const { data, error } = await client.custom_templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomTemplatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getCustomTemplatesIdFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>,
) {
  return ['custom_templates', '/custom_templates/{id}/file', toValue(params)] as const
}

export function getCustomTemplatesIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.custom_templates>['file']['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomTemplatesIdFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .custom_templates(toValue(params))
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCustomTemplatesIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomTemplatesIdFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.custom_templates>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCustomTemplatesIdFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .custom_templates(toValue(params))
          .file.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>) {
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
      const { data, error } = await client
        .custom_templates(toValue(params))
        .git_fetch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCustomTemplatesIdGitFetch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['git_fetch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.custom_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCustomTemplatesIdGitFetchMutationOptions<TError, TOnMutateResult>(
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

export function usePostCustomTemplatesCreateFile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.file.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomTemplatesCreateFileMutationOptions<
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

export function usePostCustomTemplatesCreateRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomTemplatesCreateRepositoryMutationOptions<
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

export function usePostCustomTemplatesCreateString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomTemplatesCreateStringMutationOptions<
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

export function getDockerEnvironmentIdContainersContainerIdGpusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.docker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.docker>['containers']>[0]>,
) {
  return [
    'docker',
    '/docker/{environmentId}/containers/{containerId}/gpus',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDockerEnvironmentIdContainersContainerIdGpusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.docker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.docker>['containers']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDockerEnvironmentIdContainersContainerIdGpusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .docker(toValue(params))
        .containers(toValue(params2))
        .gpus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDockerEnvironmentIdContainersContainerIdGpus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.docker>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.docker>['containers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDockerEnvironmentIdContainersContainerIdGpusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDockerEnvironmentIdContainersContainerIdGpusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .docker(toValue(params))
          .containers(toValue(params2))
          .gpus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDockerEnvironmentIdDashboardQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.docker>[0]>,
) {
  return ['docker', '/docker/{environmentId}/dashboard', toValue(params)] as const
}

export function getDockerEnvironmentIdDashboardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.docker>[0]>,
  options?: Parameters<ReturnType<typeof client.docker>['dashboard']['get']>[0],
) {
  return {
    queryKey: computed(() => getDockerEnvironmentIdDashboardQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .docker(toValue(params))
        .dashboard.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDockerEnvironmentIdDashboard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docker>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDockerEnvironmentIdDashboardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docker>['dashboard']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDockerEnvironmentIdDashboardQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .docker(toValue(params))
          .dashboard.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDockerEnvironmentIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.docker>[0]>,
  options?: Parameters<ReturnType<typeof client.docker>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docker', '/docker/{environmentId}/images', toValue(params), keyArgs] as const
}

export function getDockerEnvironmentIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.docker>[0]>,
  options?: Parameters<ReturnType<typeof client.docker>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => getDockerEnvironmentIdImagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .docker(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDockerEnvironmentIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.docker>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDockerEnvironmentIdImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.docker>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDockerEnvironmentIdImagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .docker(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEdgeGroupsQueryKey() {
  return ['edge_groups', '/edge_groups'] as const
}

export function getEdgeGroupsQueryOptions(options?: Parameters<typeof client.edge_groups.get>[0]) {
  return {
    queryKey: getEdgeGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.edge_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeGroups<
  TData = Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edge_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
          ReturnType<typeof getEdgeGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.edge_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEdgeGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.edge_groups.get({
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

export function usePostEdgeGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.edge_groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.edge_groups.post>[0]
            options?: Parameters<typeof client.edge_groups.post>[1]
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
  const mutationDefaults = getPostEdgeGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEdgeGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_groups>[0]>,
) {
  return ['edge_groups', '/edge_groups/{id}', toValue(params)] as const
}

export function getEdgeGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.edge_groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeGroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .edge_groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEdgeGroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .edge_groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.edge_groups>[0]>) {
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
      const { data, error } = await client.edge_groups(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEdgeGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEdgeGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.edge_groups>[0]>) {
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
      const { data, error } = await client.edge_groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEdgeGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEdgeGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEdgeJobsQueryKey() {
  return ['edge_jobs', '/edge_jobs'] as const
}

export function getEdgeJobsQueryOptions(options?: Parameters<typeof client.edge_jobs.get>[0]) {
  return {
    queryKey: getEdgeJobsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.edge_jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeJobs<
  TData = Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getEdgeJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.edge_jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEdgeJobsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.edge_jobs.get({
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

export function getEdgeJobsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
) {
  return ['edge_jobs', '/edge_jobs/{id}', toValue(params)] as const
}

export function getEdgeJobsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.edge_jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeJobsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .edge_jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeJobsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEdgeJobsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .edge_jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutEdgeJobsIdMutationKey() {
  return ['edge_jobs', '/edge_jobs/{id}', 'PUT'] as const
}

export function getPutEdgeJobsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>) {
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
      const { data, error } = await client.edge_jobs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEdgeJobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEdgeJobsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>) {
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
      const { data, error } = await client.edge_jobs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEdgeJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEdgeJobsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEdgeJobsIdFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
) {
  return ['edge_jobs', '/edge_jobs/{id}/file', toValue(params)] as const
}

export function getEdgeJobsIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.edge_jobs>['file']['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeJobsIdFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .edge_jobs(toValue(params))
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeJobsIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeJobsIdFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_jobs>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEdgeJobsIdFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .edge_jobs(toValue(params))
          .file.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEdgeJobsIdTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
) {
  return ['edge_jobs', '/edge_jobs/{id}/tasks', toValue(params)] as const
}

export function getEdgeJobsIdTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.edge_jobs>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeJobsIdTasksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .edge_jobs(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeJobsIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeJobsIdTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_jobs>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEdgeJobsIdTasksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .edge_jobs(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEdgeJobsIdTasksTaskIDLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0]>,
) {
  return [
    'edge_jobs',
    '/edge_jobs/{id}/tasks/{taskID}/logs',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEdgeJobsIdTasksTaskIDLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeJobsIdTasksTaskIDLogsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .edge_jobs(toValue(params))
        .tasks(toValue(params2))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeJobsIdTasksTaskIDLogs<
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
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeJobsIdTasksTaskIDLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEdgeJobsIdTasksTaskIDLogsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .edge_jobs(toValue(params))
          .tasks(toValue(params2))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0]>,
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
      const { data, error } = await client
        .edge_jobs(toValue(params))
        .tasks(toValue(params2))
        .logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEdgeJobsIdTasksTaskIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEdgeJobsIdTasksTaskIDLogsMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0]>,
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
        .edge_jobs(toValue(params))
        .tasks(toValue(params2))
        .logs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEdgeJobsIdTasksTaskIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_jobs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEdgeJobsIdTasksTaskIDLogsMutationOptions<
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

export function usePostEdgeJobsCreateFile<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.create.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEdgeJobsCreateFileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostEdgeJobsCreateString<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.create.string.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEdgeJobsCreateStringMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEdgeStacksQueryKey(options?: Parameters<typeof client.edge_stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge_stacks', '/edge_stacks', keyArgs] as const
}

export function getEdgeStacksQueryOptions(options?: Parameters<typeof client.edge_stacks.get>[0]) {
  return {
    queryKey: getEdgeStacksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.edge_stacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeStacks<
  TData = Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.edge_stacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
          ReturnType<typeof getEdgeStacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.edge_stacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEdgeStacksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.edge_stacks.get({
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

export function getEdgeStacksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>,
) {
  return ['edge_stacks', '/edge_stacks/{id}', toValue(params)] as const
}

export function getEdgeStacksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>,
  options?: Parameters<ReturnType<typeof client.edge_stacks>['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeStacksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .edge_stacks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeStacksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeStacksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_stacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEdgeStacksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .edge_stacks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>) {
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
      const { data, error } = await client.edge_stacks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEdgeStacksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEdgeStacksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>) {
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
      const { data, error } = await client.edge_stacks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEdgeStacksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEdgeStacksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEdgeStacksIdFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>,
) {
  return ['edge_stacks', '/edge_stacks/{id}/file', toValue(params)] as const
}

export function getEdgeStacksIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>,
  options?: Parameters<ReturnType<typeof client.edge_stacks>['file']['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeStacksIdFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .edge_stacks(toValue(params))
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeStacksIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeStacksIdFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.edge_stacks>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEdgeStacksIdFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .edge_stacks(toValue(params))
          .file.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>) {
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
      const { data, error } = await client.edge_stacks(toValue(params)).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEdgeStacksIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.edge_stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEdgeStacksIdStatusMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostEdgeStacksCreateFile<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_stacks.create.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEdgeStacksCreateFileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostEdgeStacksCreateRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.edge_stacks.create.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEdgeStacksCreateRepositoryMutationOptions<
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

export function usePostEdgeStacksCreateString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.edge_stacks.create.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEdgeStacksCreateStringMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEndpointGroupsQueryKey(
  options?: Parameters<typeof client.endpoint_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint_groups', '/endpoint_groups', keyArgs] as const
}

export function getEndpointGroupsQueryOptions(
  options?: Parameters<typeof client.endpoint_groups.get>[0],
) {
  return {
    queryKey: getEndpointGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.endpoint_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointGroups<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
          ReturnType<typeof getEndpointGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoint_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEndpointGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.endpoint_groups.get({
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

export function usePostEndpointGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.endpoint_groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.endpoint_groups.post>[0]
            options?: Parameters<typeof client.endpoint_groups.post>[1]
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
  const mutationDefaults = getPostEndpointGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEndpointGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.endpoint_groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint_groups', '/endpoint_groups/{id}', toValue(params), keyArgs] as const
}

export function getEndpointGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.endpoint_groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getEndpointGroupsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .endpoint_groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEndpointGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.endpoint_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEndpointGroupsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .endpoint_groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>) {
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
      const { data, error } = await client.endpoint_groups(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEndpointGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEndpointGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>) {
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
      const { data, error } = await client.endpoint_groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEndpointGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEndpointGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoint_groups>['endpoints']>[0]>,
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
        .endpoint_groups(toValue(params))
        .endpoints(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEndpointGroupsIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoint_groups>['endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEndpointGroupsIdEndpointsEndpointIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoint_groups>['endpoints']>[0]>,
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
        .endpoint_groups(toValue(params))
        .endpoints(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEndpointGroupsIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoint_groups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoint_groups>['endpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEndpointGroupsIdEndpointsEndpointIdMutationOptions<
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

export function getEndpointsQueryKey(options?: Parameters<typeof client.endpoints.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints', keyArgs] as const
}

export function getEndpointsQueryOptions(options?: Parameters<typeof client.endpoints.get>[0]) {
  return {
    queryKey: getEndpointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEndpoints<
  TData = Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
          ReturnType<typeof getEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEndpointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.endpoints.get({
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

export function usePostEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.endpoints.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.endpoints.post>[0]
            options?: Parameters<typeof client.endpoints.post>[1]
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
  const mutationDefaults = getPostEndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.endpoints.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.endpoints.delete>[0]
            options?: Parameters<typeof client.endpoints.delete>[1]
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
  const mutationDefaults = getDeleteEndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEndpointsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: Parameters<ReturnType<typeof client.endpoints>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints/{id}', toValue(params), keyArgs] as const
}

export function getEndpointsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: Parameters<ReturnType<typeof client.endpoints>['get']>[0],
) {
  return {
    queryKey: computed(() => getEndpointsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .endpoints(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEndpointsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.endpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEndpointsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .endpoints(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutEndpointsIdMutationKey() {
  return ['endpoints', '/endpoints/{id}', 'PUT'] as const
}

export function getPutEndpointsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.endpoints>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>) {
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
      const { data, error } = await client.endpoints(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEndpointsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.endpoints>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEndpointsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>) {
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
      const { data, error } = await client.endpoints(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEndpointsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>) {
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
      const { data, error } = await client.endpoints(toValue(params)).association.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEndpointsIdAssociation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['association']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEndpointsIdAssociationMutationOptions<TError, TOnMutateResult>(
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
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>) {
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
        .endpoints(toValue(params))
        .docker.v2.browse.put.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEndpointsIdDockerV2BrowsePut<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEndpointsIdDockerV2BrowsePutMutationOptions<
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

export function getEndpointsIdDockerhubRegistryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoints>['dockerhub']>[0]>,
) {
  return [
    'endpoints',
    '/endpoints/{id}/dockerhub/{registryId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEndpointsIdDockerhubRegistryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoints>['dockerhub']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEndpointsIdDockerhubRegistryIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .endpoints(toValue(params))
        .dockerhub(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointsIdDockerhubRegistryId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoints>['dockerhub']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEndpointsIdDockerhubRegistryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEndpointsIdDockerhubRegistryIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .endpoints(toValue(params))
          .dockerhub(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoints>['edge']['jobs']>[0]>,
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
        .endpoints(toValue(params))
        .edge.jobs(toValue(params2))
        .logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEndpointsIdEdgeJobsJobIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoints>['edge']['jobs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEndpointsIdEdgeJobsJobIDLogsMutationOptions<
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

export function getEndpointsIdEdgeStacksStackIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoints>['edge']['stacks']>[0]>,
) {
  return [
    'endpoints',
    '/endpoints/{id}/edge/stacks/{stackId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEndpointsIdEdgeStacksStackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoints>['edge']['stacks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEndpointsIdEdgeStacksStackIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .endpoints(toValue(params))
        .edge.stacks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointsIdEdgeStacksStackId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoints>['edge']['stacks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEndpointsIdEdgeStacksStackIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEndpointsIdEdgeStacksStackIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .endpoints(toValue(params))
          .edge.stacks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEndpointsIdEdgeStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
) {
  return ['endpoints', '/endpoints/{id}/edge/status', toValue(params)] as const
}

export function getEndpointsIdEdgeStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: Parameters<ReturnType<typeof client.endpoints>['edge']['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getEndpointsIdEdgeStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .endpoints(toValue(params))
        .edge.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointsIdEdgeStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEndpointsIdEdgeStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.endpoints>['edge']['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEndpointsIdEdgeStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .endpoints(toValue(params))
          .edge.status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>) {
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
      const { data, error } = await client
        .endpoints(toValue(params))
        .forceupdateservice.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEndpointsIdForceupdateservice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEndpointsIdForceupdateserviceMutationOptions<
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

export function getEndpointsIdKubernetesHelmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints/{id}/kubernetes/helm', toValue(params), keyArgs] as const
}

export function getEndpointsIdKubernetesHelmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>[0],
) {
  return {
    queryKey: computed(() => getEndpointsIdKubernetesHelmQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .endpoints(toValue(params))
        .kubernetes.helm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointsIdKubernetesHelm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEndpointsIdKubernetesHelmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEndpointsIdKubernetesHelmQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .endpoints(toValue(params))
          .kubernetes.helm.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>) {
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
      const { data, error } = await client
        .endpoints(toValue(params))
        .kubernetes.helm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEndpointsIdKubernetesHelm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEndpointsIdKubernetesHelmMutationOptions<TError, TOnMutateResult>(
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

export function getEndpointsIdKubernetesHelmReleaseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'endpoints',
    '/endpoints/{id}/kubernetes/helm/{release}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEndpointsIdKubernetesHelmReleaseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEndpointsIdKubernetesHelmReleaseQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .endpoints(toValue(params))
        .kubernetes.helm(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointsIdKubernetesHelmRelease<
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEndpointsIdKubernetesHelmReleaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEndpointsIdKubernetesHelmReleaseQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .endpoints(toValue(params))
          .kubernetes.helm(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0]
  >,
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
        .endpoints(toValue(params))
        .kubernetes.helm(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEndpointsIdKubernetesHelmRelease<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEndpointsIdKubernetesHelmReleaseMutationOptions<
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

export function getEndpointsIdKubernetesHelmReleaseHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'endpoints',
    '/endpoints/{id}/kubernetes/helm/{release}/history',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEndpointsIdKubernetesHelmReleaseHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEndpointsIdKubernetesHelmReleaseHistoryQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .endpoints(toValue(params))
        .kubernetes.helm(toValue(params2))
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointsIdKubernetesHelmReleaseHistory<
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getEndpointsIdKubernetesHelmReleaseHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEndpointsIdKubernetesHelmReleaseHistoryQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .endpoints(toValue(params))
          .kubernetes.helm(toValue(params2))
          .history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0]
  >,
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
        .endpoints(toValue(params))
        .kubernetes.helm(toValue(params2))
        .rollback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEndpointsIdKubernetesHelmReleaseRollback<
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEndpointsIdKubernetesHelmReleaseRollbackMutationOptions<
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

export function getEndpointsIdRegistriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: Parameters<ReturnType<typeof client.endpoints>['registries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints/{id}/registries', toValue(params), keyArgs] as const
}

export function getEndpointsIdRegistriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: Parameters<ReturnType<typeof client.endpoints>['registries']['get']>[0],
) {
  return {
    queryKey: computed(() => getEndpointsIdRegistriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .endpoints(toValue(params))
        .registries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointsIdRegistries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEndpointsIdRegistriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.endpoints>['registries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEndpointsIdRegistriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .endpoints(toValue(params))
          .registries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoints>['registries']>[0]>,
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
      const { data, error } = await client
        .endpoints(toValue(params))
        .registries(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEndpointsIdRegistriesRegistryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.endpoints>['registries']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEndpointsIdRegistriesRegistryIdMutationOptions<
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

export function getPutEndpointsIdSettingsMutationKey() {
  return ['endpoints', '/endpoints/{id}/settings', 'PUT'] as const
}

export function getPutEndpointsIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>) {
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
      const { data, error } = await client.endpoints(toValue(params)).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEndpointsIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEndpointsIdSettingsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>) {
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
      const { data, error } = await client.endpoints(toValue(params)).snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEndpointsIdSnapshot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['snapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEndpointsIdSnapshotMutationOptions<TError, TOnMutateResult>(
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

export function usePostEndpointsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEndpointsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostEndpointsGlobalKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.endpoints)['global-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEndpointsGlobalKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutEndpointsRelations<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.relations.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEndpointsRelationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostEndpointsSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEndpointsSnapshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEndpointsSummaryQueryKey() {
  return ['endpoints', '/endpoints/summary'] as const
}

export function getEndpointsSummaryQueryOptions(
  options?: Parameters<typeof client.endpoints.summary.get>[0],
) {
  return {
    queryKey: getEndpointsSummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.endpoints.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEndpointsSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.endpoints.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.endpoints.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.endpoints.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEndpointsSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoints.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEndpointsSummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.endpoints.summary.get({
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

export function usePostGitopsRepoFilePreview<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.repo.file.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGitopsRepoFilePreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGitopsSourcesQueryKey(
  options?: Parameters<typeof client.gitops.sources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gitops', '/gitops/sources', keyArgs] as const
}

export function getGitopsSourcesQueryOptions(
  options?: Parameters<typeof client.gitops.sources.get>[0],
) {
  return {
    queryKey: getGitopsSourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gitops.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGitopsSources<
  TData = Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
          ReturnType<typeof getGitopsSourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gitops.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGitopsSourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gitops.sources.get({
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

export function getGitopsSourcesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>,
) {
  return ['gitops', '/gitops/sources/{id}', toValue(params)] as const
}

export function getGitopsSourcesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.gitops.sources>['get']>[0],
) {
  return {
    queryKey: computed(() => getGitopsSourcesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gitops
        .sources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGitopsSourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGitopsSourcesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gitops.sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGitopsSourcesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gitops
          .sources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>) {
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
      const { data, error } = await client.gitops.sources(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGitopsSourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGitopsSourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>) {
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
      const { data, error } = await client.gitops.sources(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGitopsSourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGitopsSourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>) {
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
      const { data, error } = await client.gitops.sources(toValue(params)).access.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGitopsSourcesIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGitopsSourcesIdAccessMutationOptions<TError, TOnMutateResult>(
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

export function getPostGitopsSourcesIdTestMutationKey() {
  return ['gitops', '/gitops/sources/{id}/test', 'POST'] as const
}

export function getPostGitopsSourcesIdTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>) {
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
      const { data, error } = await client.gitops.sources(toValue(params)).test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGitopsSourcesIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGitopsSourcesIdTestMutationOptions<TError, TOnMutateResult>(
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

export function getGitopsSourcesIdWorkflowsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>,
) {
  return ['gitops', '/gitops/sources/{id}/workflows', toValue(params)] as const
}

export function getGitopsSourcesIdWorkflowsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.gitops.sources>['workflows']['get']>[0],
) {
  return {
    queryKey: computed(() => getGitopsSourcesIdWorkflowsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gitops
        .sources(toValue(params))
        .workflows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGitopsSourcesIdWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGitopsSourcesIdWorkflowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gitops.sources>['workflows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGitopsSourcesIdWorkflowsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gitops
          .sources(toValue(params))
          .workflows.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostGitopsSourcesGit<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.git.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGitopsSourcesGitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGitopsSourcesSummaryQueryKey() {
  return ['gitops', '/gitops/sources/summary'] as const
}

export function getGitopsSourcesSummaryQueryOptions(
  options?: Parameters<typeof client.gitops.sources.summary.get>[0],
) {
  return {
    queryKey: getGitopsSourcesSummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gitops.sources.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGitopsSourcesSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.gitops.sources.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.gitops.sources.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.gitops.sources.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGitopsSourcesSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gitops.sources.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGitopsSourcesSummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gitops.sources.summary.get({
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

export function usePostGitopsSourcesTest<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGitopsSourcesTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGitopsWorkflowsQueryKey(
  options?: Parameters<typeof client.gitops.workflows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gitops', '/gitops/workflows', keyArgs] as const
}

export function getGitopsWorkflowsQueryOptions(
  options?: Parameters<typeof client.gitops.workflows.get>[0],
) {
  return {
    queryKey: getGitopsWorkflowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gitops.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGitopsWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
          ReturnType<typeof getGitopsWorkflowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gitops.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGitopsWorkflowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gitops.workflows.get({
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

export function getGitopsWorkflowsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.workflows>[0]>,
) {
  return ['gitops', '/gitops/workflows/{id}', toValue(params)] as const
}

export function getGitopsWorkflowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.gitops.workflows>['get']>[0],
) {
  return {
    queryKey: computed(() => getGitopsWorkflowsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gitops
        .workflows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGitopsWorkflowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gitops.workflows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGitopsWorkflowsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gitops.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGitopsWorkflowsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gitops
          .workflows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGitopsWorkflowsSummaryQueryKey() {
  return ['gitops', '/gitops/workflows/summary'] as const
}

export function getGitopsWorkflowsSummaryQueryOptions(
  options?: Parameters<typeof client.gitops.workflows.summary.get>[0],
) {
  return {
    queryKey: getGitopsWorkflowsSummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gitops.workflows.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGitopsWorkflowsSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGitopsWorkflowsSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gitops.workflows.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGitopsWorkflowsSummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gitops.workflows.summary.get({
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

export function getKubernetesIdApplicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: Parameters<ReturnType<typeof client.kubernetes>['applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/applications', toValue(params), keyArgs] as const
}

export function getKubernetesIdApplicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: Parameters<ReturnType<typeof client.kubernetes>['applications']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdApplicationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .applications.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.kubernetes>['applications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdApplicationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .applications.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdApplicationsCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/applications/count', toValue(params)] as const
}

export function getKubernetesIdApplicationsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['applications']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdApplicationsCountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .applications.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdApplicationsCount<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdApplicationsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['applications']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdApplicationsCountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .applications.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
        .kubernetes(toValue(params))
        .cluster_role_bindings.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdClusterRoleBindingsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdClusterRoleBindingsDeleteMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
        .kubernetes(toValue(params))
        .cluster_roles.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdClusterRolesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdClusterRolesDeleteMutationOptions<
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

export function getKubernetesIdClusterrolebindingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/clusterrolebindings', toValue(params)] as const
}

export function getKubernetesIdClusterrolebindingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdClusterrolebindingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .clusterrolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdClusterrolebindings<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdClusterrolebindingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdClusterrolebindingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .clusterrolebindings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdClusterrolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/clusterroles', toValue(params)] as const
}

export function getKubernetesIdClusterrolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['clusterroles']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdClusterrolesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .clusterroles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdClusterroles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdClusterrolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['clusterroles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdClusterrolesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .clusterroles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdConfigmapsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/configmaps', toValue(params), keyArgs] as const
}

export function getKubernetesIdConfigmapsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdConfigmapsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .configmaps.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdConfigmaps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdConfigmapsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdConfigmapsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .configmaps.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdConfigmapsCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/configmaps/count', toValue(params)] as const
}

export function getKubernetesIdConfigmapsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdConfigmapsCountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .configmaps.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdConfigmapsCount<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdConfigmapsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdConfigmapsCountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .configmaps.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdCronJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/cron_jobs', toValue(params)] as const
}

export function getKubernetesIdCronJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdCronJobsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .cron_jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdCronJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdCronJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdCronJobsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .cron_jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
      const { data, error } = await client
        .kubernetes(toValue(params))
        .cron_jobs.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdCronJobsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdCronJobsDeleteMutationOptions<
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

export function getKubernetesIdDashboardQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/dashboard', toValue(params)] as const
}

export function getKubernetesIdDashboardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['dashboard']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdDashboardQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .dashboard.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdDashboard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdDashboardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['dashboard']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdDashboardQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .dashboard.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/deployments', toValue(params), keyArgs] as const
}

export function getKubernetesIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdDeploymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdDescribeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: Parameters<ReturnType<typeof client.kubernetes>['describe']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/describe', toValue(params), keyArgs] as const
}

export function getKubernetesIdDescribeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: Parameters<ReturnType<typeof client.kubernetes>['describe']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdDescribeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .describe.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdDescribe<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdDescribeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.kubernetes>['describe']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdDescribeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .describe.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/events', toValue(params), keyArgs] as const
}

export function getKubernetesIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdIngressclassesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/ingressclasses', toValue(params)] as const
}

export function getKubernetesIdIngressclassesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdIngressclassesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .ingressclasses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdIngressclasses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdIngressclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdIngressclassesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .ingressclasses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdIngresscontrollersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/ingresscontrollers', toValue(params), keyArgs] as const
}

export function getKubernetesIdIngresscontrollersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdIngresscontrollersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .ingresscontrollers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdIngresscontrollers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdIngresscontrollersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdIngresscontrollersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .ingresscontrollers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
      const { data, error } = await client
        .kubernetes(toValue(params))
        .ingresscontrollers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdIngresscontrollers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdIngresscontrollersMutationOptions<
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

export function getKubernetesIdIngressesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/ingresses', toValue(params), keyArgs] as const
}

export function getKubernetesIdIngressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdIngressesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .ingresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdIngresses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdIngressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdIngressesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .ingresses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdIngressesCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/ingresses/count', toValue(params)] as const
}

export function getKubernetesIdIngressesCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdIngressesCountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .ingresses.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdIngressesCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdIngressesCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdIngressesCountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .ingresses.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
      const { data, error } = await client
        .kubernetes(toValue(params))
        .ingresses.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdIngressesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdIngressesDeleteMutationOptions<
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

export function getKubernetesIdJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/jobs', toValue(params), keyArgs] as const
}

export function getKubernetesIdJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdJobsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdJobsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
      const { data, error } = await client
        .kubernetes(toValue(params))
        .jobs.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdJobsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdJobsDeleteMutationOptions<TError, TOnMutateResult>(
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
      const { data, error } = await client
        .kubernetes(toValue(params))
        .manifests.dry_run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdManifestsDryRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdManifestsDryRunMutationOptions<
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

export function getKubernetesIdMaxResourceLimitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/max_resource_limits', toValue(params)] as const
}

export function getKubernetesIdMaxResourceLimitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdMaxResourceLimitsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .max_resource_limits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdMaxResourceLimits<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdMaxResourceLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdMaxResourceLimitsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .max_resource_limits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdMetricsApplicationsResourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: Parameters<
    ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/metrics/applications_resources',
    toValue(params),
    keyArgs,
  ] as const
}

export function getKubernetesIdMetricsApplicationsResourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: Parameters<
    ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdMetricsApplicationsResourcesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .metrics.applications_resources.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdMetricsApplicationsResources<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdMetricsApplicationsResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdMetricsApplicationsResourcesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .metrics.applications_resources.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdMetricsNodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/metrics/nodes', toValue(params)] as const
}

export function getKubernetesIdMetricsNodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdMetricsNodesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .metrics.nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdMetricsNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdMetricsNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdMetricsNodesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .metrics.nodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdMetricsNodesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']>[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/metrics/nodes/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getKubernetesIdMetricsNodesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdMetricsNodesNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .metrics.nodes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdMetricsNodesName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdMetricsNodesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdMetricsNodesNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .metrics.nodes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdMetricsPodsNamespaceNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/metrics/pods/{namespace}/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getKubernetesIdMetricsPodsNamespaceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdMetricsPodsNamespaceNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .metrics.pods(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdMetricsPodsNamespaceName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getKubernetesIdMetricsPodsNamespaceNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdMetricsPodsNamespaceNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .metrics.pods(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdMetricsPodsNamespaceNamespaceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/metrics/pods/namespace/{namespace}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getKubernetesIdMetricsPodsNamespaceNamespaceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdMetricsPodsNamespaceNamespaceQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .metrics.pods.namespace(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdMetricsPodsNamespaceNamespace<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getKubernetesIdMetricsPodsNamespaceNamespaceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdMetricsPodsNamespaceNamespaceQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .metrics.pods.namespace(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdNamespacesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/namespaces', toValue(params), keyArgs] as const
}

export function getKubernetesIdNamespacesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdNamespacesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdNamespacesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
      const { data, error } = await client.kubernetes(toValue(params)).namespaces.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdNamespacesMutationOptions<TError, TOnMutateResult>(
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

export function getPostKubernetesIdNamespacesMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces', 'POST'] as const
}

export function getPostKubernetesIdNamespacesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdNamespacesMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteKubernetesIdNamespacesMutationKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces', 'DELETE'] as const
}

export function getDeleteKubernetesIdNamespacesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKubernetesIdNamespacesMutationOptions<TError, TOnMutateResult>(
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

export function getKubernetesIdNamespacesNamespaceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdNamespacesNamespaceQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespace<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesNamespaceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespaceQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespacesNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdNamespacesNamespaceMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .configmaps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdNamespacesNamespaceConfigmaps<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdNamespacesNamespaceConfigmapsMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']>[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .configmaps(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceConfigmapsConfigmap<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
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
        getKubernetesIdNamespacesNamespaceConfigmapsConfigmapQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .configmaps(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .configmaps(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespacesNamespaceConfigmapsConfigmap<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdNamespacesNamespaceConfigmapsConfigmapMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .configmaps(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceDeploymentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceDeployments<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesNamespaceDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespaceDeploymentsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdNamespacesNamespaceDeployments<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdNamespacesNamespaceDeploymentsMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceDeploymentsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getKubernetesIdNamespacesNamespaceDeploymentsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceDeploymentsNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .deployments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceDeploymentsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getKubernetesIdNamespacesNamespaceDeploymentsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
        getKubernetesIdNamespacesNamespaceDeploymentsNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .deployments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .deployments(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespacesNamespaceDeploymentsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdNamespacesNamespaceDeploymentsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .deployments(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKubernetesIdNamespacesNamespaceDeploymentsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKubernetesIdNamespacesNamespaceDeploymentsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .deployments(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchKubernetesIdNamespacesNamespaceDeploymentsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchKubernetesIdNamespacesNamespaceDeploymentsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .deployments(toValue(params3))
        .rollback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdNamespacesNamespaceDeploymentsNameRollback<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostKubernetesIdNamespacesNamespaceDeploymentsNameRollbackMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .deployments(toValue(params3))
        .scale.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespacesNamespaceDeploymentsNameScale<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdNamespacesNamespaceDeploymentsNameScaleMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/events',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceEventsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceEvents<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesNamespaceEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespaceEventsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdNamespacesNamespaceIngresscontrollersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresscontrollers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getKubernetesIdNamespacesNamespaceIngresscontrollersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceIngresscontrollersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .ingresscontrollers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceIngresscontrollers<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getKubernetesIdNamespacesNamespaceIngresscontrollersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespaceIngresscontrollersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .ingresscontrollers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .ingresscontrollers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespacesNamespaceIngresscontrollers<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdNamespacesNamespaceIngresscontrollersMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceIngressesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresses',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getKubernetesIdNamespacesNamespaceIngressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdNamespacesNamespaceIngressesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .ingresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceIngresses<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesNamespaceIngressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespaceIngressesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .ingresses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .ingresses.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdNamespacesNamespaceIngressesMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .ingresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdNamespacesNamespaceIngresses<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdNamespacesNamespaceIngressesMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceIngressesIngressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']>[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresses/{ingress}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getKubernetesIdNamespacesNamespaceIngressesIngressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceIngressesIngressQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .ingresses(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceIngressesIngress<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getKubernetesIdNamespacesNamespaceIngressesIngressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespaceIngressesIngressQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .ingresses(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.kubernetes>['namespaces']
    >['persistent_volume_claims']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .persistent_volume_claims.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespacePersistentVolumeClaims<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.kubernetes>['namespaces']
      >['persistent_volume_claims']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespacePersistentVolumeClaimsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .persistent_volume_claims.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .persistent_volume_claims.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdNamespacesNamespacePersistentVolumeClaims<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostKubernetesIdNamespacesNamespacePersistentVolumeClaimsMutationOptions<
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

export function getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
    >[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .persistent_volume_claims(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespacePersistentVolumeClaimsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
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
                    ReturnType<typeof client.kubernetes>['namespaces']
                  >['persistent_volume_claims']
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
                  ReturnType<
                    ReturnType<typeof client.kubernetes>['namespaces']
                  >['persistent_volume_claims']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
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
        getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .persistent_volume_claims(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdNamespacesNamespacePodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/pods',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespacePodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespacePodsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .pods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespacePods<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesNamespacePodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespacePodsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .pods.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .pods(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKubernetesIdNamespacesNamespacePodsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKubernetesIdNamespacesNamespacePodsNameMutationOptions<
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

export function getKubernetesIdNamespacesNamespacePodsNameLogQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>['log']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/pods/{name}/log',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespacePodsNameLogQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>['log']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespacePodsNameLogQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .pods(toValue(params3))
        .log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespacePodsNameLog<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getKubernetesIdNamespacesNamespacePodsNameLogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
      >['log']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespacePodsNameLogQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .pods(toValue(params3))
          .log.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .pods(toValue(params3))
        .restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdNamespacesNamespacePodsNameRestart<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdNamespacesNamespacePodsNameRestartMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceReplicasetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/replicasets',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceReplicasetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceReplicasetsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .replicasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceReplicasets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesNamespaceReplicasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespaceReplicasetsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .replicasets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdNamespacesNamespaceResourceQuotasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/resource_quotas',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getKubernetesIdNamespacesNamespaceResourceQuotasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceResourceQuotasQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .resource_quotas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceResourceQuotas<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getKubernetesIdNamespacesNamespaceResourceQuotasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespaceResourceQuotasQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .resource_quotas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdNamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdNamespacesNamespaceSecretsMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceSecretsSecretQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getKubernetesIdNamespacesNamespaceSecretsSecretQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceSecretsSecretQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .secrets(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceSecretsSecret<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getKubernetesIdNamespacesNamespaceSecretsSecretQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespaceSecretsSecretQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .secrets(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .secrets(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespacesNamespaceSecretsSecret<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdNamespacesNamespaceSecretsSecretMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .secrets(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKubernetesIdNamespacesNamespaceSecretsSecret<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKubernetesIdNamespacesNamespaceSecretsSecretMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
    >[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/service_accounts/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .service_accounts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceServiceAccountsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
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
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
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
                  ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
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
        getKubernetesIdNamespacesNamespaceServiceAccountsNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .service_accounts(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
    >[0]
  >,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .service_accounts(toValue(params3))
        .image_pull_secrets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/services',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getKubernetesIdNamespacesNamespaceServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdNamespacesNamespaceServicesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceServices<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesNamespaceServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdNamespacesNamespaceServicesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .services.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespacesNamespaceServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdNamespacesNamespaceServicesMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdNamespacesNamespaceServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdNamespacesNamespaceServicesMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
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
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .system.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdNamespacesNamespaceSystem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdNamespacesNamespaceSystemMutationOptions<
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

export function getKubernetesIdNamespacesNamespaceVolumesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/volumes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getKubernetesIdNamespacesNamespaceVolumesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdNamespacesNamespaceVolumesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces(toValue(params2))
        .volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesNamespaceVolumes<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesNamespaceVolumesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdNamespacesNamespaceVolumesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces(toValue(params2))
          .volumes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdNamespacesCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/namespaces/count', toValue(params)] as const
}

export function getKubernetesIdNamespacesCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdNamespacesCountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .namespaces.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNamespacesCount<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNamespacesCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdNamespacesCountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .namespaces.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdNodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/nodes', toValue(params)] as const
}

export function getKubernetesIdNodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdNodesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdNodesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .nodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['nodes']>[0]>,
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
        .kubernetes(toValue(params))
        .nodes(toValue(params2))
        .drain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdNodesNameDrain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['nodes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdNodesNameDrainMutationOptions<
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

export function getKubernetesIdNodesLimitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/nodes_limits', toValue(params)] as const
}

export function getKubernetesIdNodesLimitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdNodesLimitsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .nodes_limits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdNodesLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdNodesLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdNodesLimitsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .nodes_limits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdPersistentVolumeClaimsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/persistent_volume_claims', toValue(params)] as const
}

export function getKubernetesIdPersistentVolumeClaimsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdPersistentVolumeClaimsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .persistent_volume_claims.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdPersistentVolumeClaims<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdPersistentVolumeClaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdPersistentVolumeClaimsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .persistent_volume_claims.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
        .kubernetes(toValue(params))
        .persistent_volume_claims.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdPersistentVolumeClaimsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdPersistentVolumeClaimsDeleteMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
        .kubernetes(toValue(params))
        .persistent_volume_claims.resize.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdPersistentVolumeClaimsResize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdPersistentVolumeClaimsResizeMutationOptions<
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

export function getKubernetesIdPersistentVolumesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/persistent_volumes', toValue(params)] as const
}

export function getKubernetesIdPersistentVolumesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdPersistentVolumesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .persistent_volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdPersistentVolumes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdPersistentVolumesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdPersistentVolumesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .persistent_volumes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdPersistentVolumesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']>[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/persistent_volumes/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getKubernetesIdPersistentVolumesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdPersistentVolumesNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .persistent_volumes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdPersistentVolumesName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdPersistentVolumesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdPersistentVolumesNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .persistent_volumes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
        .kubernetes(toValue(params))
        .persistent_volumes.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdPersistentVolumesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdPersistentVolumesDeleteMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
        .kubernetes(toValue(params))
        .persistent_volumes.reclaim_policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdPersistentVolumesReclaimPolicy<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdPersistentVolumesReclaimPolicyMutationOptions<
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

export function getKubernetesIdPodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['pods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/pods', toValue(params), keyArgs] as const
}

export function getKubernetesIdPodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['pods']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdPodsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .pods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdPods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdPodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['pods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdPodsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .pods.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdRbacEnabledQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/rbac_enabled', toValue(params)] as const
}

export function getKubernetesIdRbacEnabledQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdRbacEnabledQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .rbac_enabled.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdRbacEnabled<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdRbacEnabledQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdRbacEnabledQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .rbac_enabled.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
        .kubernetes(toValue(params))
        .role_bindings.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdRoleBindingsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdRoleBindingsDeleteMutationOptions<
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

export function getKubernetesIdRolebindingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/rolebindings', toValue(params)] as const
}

export function getKubernetesIdRolebindingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['rolebindings']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdRolebindingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .rolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdRolebindings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdRolebindingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['rolebindings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdRolebindingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .rolebindings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/roles', toValue(params)] as const
}

export function getKubernetesIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdRolesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdRolesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
      const { data, error } = await client
        .kubernetes(toValue(params))
        .roles.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdRolesDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdRolesDeleteMutationOptions<TError, TOnMutateResult>(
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

export function getKubernetesIdSecretsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: Parameters<ReturnType<typeof client.kubernetes>['secrets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/secrets', toValue(params), keyArgs] as const
}

export function getKubernetesIdSecretsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: Parameters<ReturnType<typeof client.kubernetes>['secrets']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdSecretsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .secrets.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdSecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.kubernetes>['secrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdSecretsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .secrets.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdSecretsCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/secrets/count', toValue(params)] as const
}

export function getKubernetesIdSecretsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdSecretsCountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .secrets.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdSecretsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdSecretsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdSecretsCountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .secrets.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
        .kubernetes(toValue(params))
        .service_accounts.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdServiceAccountsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdServiceAccountsDeleteMutationOptions<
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

export function getKubernetesIdServiceaccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/serviceaccounts', toValue(params)] as const
}

export function getKubernetesIdServiceaccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdServiceaccountsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .serviceaccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdServiceaccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdServiceaccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdServiceaccountsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .serviceaccounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/services', toValue(params), keyArgs] as const
}

export function getKubernetesIdServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdServicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdServicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdServicesCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/services/count', toValue(params)] as const
}

export function getKubernetesIdServicesCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['services']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdServicesCountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .services.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdServicesCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdServicesCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['services']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdServicesCountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .services.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
      const { data, error } = await client
        .kubernetes(toValue(params))
        .services.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdServicesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['services']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdServicesDeleteMutationOptions<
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

export function getKubernetesIdStorageClassesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/storage_classes', toValue(params)] as const
}

export function getKubernetesIdStorageClassesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdStorageClassesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .storage_classes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdStorageClasses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdStorageClassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdStorageClassesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .storage_classes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdStorageClassesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0]>,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/storage_classes/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getKubernetesIdStorageClassesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdStorageClassesNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .storage_classes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdStorageClassesName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdStorageClassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdStorageClassesNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .storage_classes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0]>,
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
        .kubernetes(toValue(params))
        .storage_classes(toValue(params2))
        .default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKubernetesIdStorageClassesNameDefault<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKubernetesIdStorageClassesNameDefaultMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>) {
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
        .kubernetes(toValue(params))
        .storage_classes.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKubernetesIdStorageClassesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKubernetesIdStorageClassesDeleteMutationOptions<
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

export function getKubernetesIdVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/version', toValue(params)] as const
}

export function getKubernetesIdVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['version']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdVersionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .version.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['version']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdVersionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .version.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdVolumesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/volumes', toValue(params), keyArgs] as const
}

export function getKubernetesIdVolumesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdVolumesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdVolumes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdVolumesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdVolumesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .volumes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdVolumesNamespaceVolumeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['volumes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>[0]
  >,
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/volumes/{namespace}/{volume}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getKubernetesIdVolumesNamespaceVolumeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['volumes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getKubernetesIdVolumesNamespaceVolumeQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .volumes(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdVolumesNamespaceVolume<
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
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.kubernetes>['volumes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdVolumesNamespaceVolumeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getKubernetesIdVolumesNamespaceVolumeQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .volumes(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesIdVolumesCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
) {
  return ['kubernetes', '/kubernetes/{id}/volumes/count', toValue(params)] as const
}

export function getKubernetesIdVolumesCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getKubernetesIdVolumesCountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .kubernetes(toValue(params))
        .volumes.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesIdVolumesCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.kubernetes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesIdVolumesCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getKubernetesIdVolumesCountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .kubernetes(toValue(params))
          .volumes.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKubernetesConfigQueryKey(
  options?: Parameters<typeof client.kubernetes.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/config', keyArgs] as const
}

export function getKubernetesConfigQueryOptions(
  options?: Parameters<typeof client.kubernetes.config.get>[0],
) {
  return {
    queryKey: getKubernetesConfigQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.kubernetes.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKubernetesConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.kubernetes.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kubernetes.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.kubernetes.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.kubernetes.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getKubernetesConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kubernetes.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKubernetesConfigQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.kubernetes.config.get({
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

export function usePostLdapCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.ldap.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ldap.check.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ldap.check.post>[0]
            options?: Parameters<typeof client.ldap.check.post>[1]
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
  const mutationDefaults = getPostLdapCheckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMotdQueryKey() {
  return ['motd', '/motd'] as const
}

export function getMotdQueryOptions(options?: Parameters<typeof client.motd.get>[0]) {
  return {
    queryKey: getMotdQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.motd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMotd<
  TData = Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.motd.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
          ReturnType<typeof getMotdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.motd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMotdQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.motd.get({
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

export function getRegistriesQueryKey() {
  return ['registries', '/registries'] as const
}

export function getRegistriesQueryOptions(options?: Parameters<typeof client.registries.get>[0]) {
  return {
    queryKey: getRegistriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegistries<
  TData = Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
          ReturnType<typeof getRegistriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegistriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registries.get({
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

export function usePostRegistries<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.registries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.registries.post>[0]
            options?: Parameters<typeof client.registries.post>[1]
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
  const mutationDefaults = getPostRegistriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRegistriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
) {
  return ['registries', '/registries/{id}', toValue(params)] as const
}

export function getRegistriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
  options?: Parameters<ReturnType<typeof client.registries>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistriesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .registries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistriesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .registries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRegistriesIdMutationKey() {
  return ['registries', '/registries/{id}', 'PUT'] as const
}

export function getPutRegistriesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>) {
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
      const { data, error } = await client.registries(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRegistriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRegistriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>) {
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
      const { data, error } = await client.registries(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRegistriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRegistriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>) {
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
      const { data, error } = await client.registries(toValue(params)).configure.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistriesIdConfigure<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['configure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registries>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegistriesIdConfigureMutationOptions<TError, TOnMutateResult>(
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

export function usePostRegistriesPing<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.registries.ping.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.registries.ping.post>[0]
            options?: Parameters<typeof client.registries.ping.post>[1]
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
  const mutationDefaults = getPostRegistriesPingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostResourceControls<
  TError = Exclude<Awaited<ReturnType<typeof client.resource_controls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourceControlsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.resource_controls>[0]>) {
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
      const { data, error } = await client.resource_controls(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutResourceControlsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_controls>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.resource_controls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutResourceControlsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.resource_controls>[0]>) {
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
      const { data, error } = await client.resource_controls(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteResourceControlsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_controls>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.resource_controls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteResourceControlsIdMutationOptions<TError, TOnMutateResult>(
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

export function usePostRestore<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.restore.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.restore.post>[0]
            options?: Parameters<typeof client.restore.post>[1]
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
  const mutationDefaults = getPostRestoreMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRolesQueryKey() {
  return ['roles', '/roles'] as const
}

export function getRolesQueryOptions(options?: Parameters<typeof client.roles.get>[0]) {
  return {
    queryKey: getRolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoles<
  TData = Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.roles.get({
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

export function getSettingsQueryKey() {
  return ['settings', '/settings'] as const
}

export function getSettingsQueryOptions(options?: Parameters<typeof client.settings.get>[0]) {
  return {
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.get({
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

export function usePutSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.put>[0]
            options?: Parameters<typeof client.settings.put>[1]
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
  const mutationDefaults = getPutSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsPublicQueryKey() {
  return ['settings', '/settings/public'] as const
}

export function getSettingsPublicQueryOptions(
  options?: Parameters<typeof client.settings.public.get>[0],
) {
  return {
    queryKey: getSettingsPublicQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.public.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsPublic<
  TData = Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.public.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
          ReturnType<typeof getSettingsPublicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.public.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsPublicQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.public.get({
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

export function getSslQueryKey() {
  return ['ssl', '/ssl'] as const
}

export function getSslQueryOptions(options?: Parameters<typeof client.ssl.get>[0]) {
  return {
    queryKey: getSslQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ssl.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSsl<
  TData = Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ssl.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'],
          ReturnType<typeof getSslQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ssl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSslQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ssl.get({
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

export function usePutSsl<
  TError = Exclude<Awaited<ReturnType<typeof client.ssl.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ssl.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ssl.put>[0]
            options?: Parameters<typeof client.ssl.put>[1]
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
  const mutationDefaults = getPutSslMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStacksQueryKey(options?: Parameters<typeof client.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stacks', '/stacks', keyArgs] as const
}

export function getStacksQueryOptions(options?: Parameters<typeof client.stacks.get>[0]) {
  return {
    queryKey: getStacksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStacks<
  TData = Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
          ReturnType<typeof getStacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStacksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stacks.get({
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

export function getStacksIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
  return ['stacks', '/stacks/{id}', toValue(params)] as const
}

export function getStacksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: Parameters<ReturnType<typeof client.stacks>['get']>[0],
) {
  return {
    queryKey: computed(() => getStacksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stacks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStacksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStacksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStacksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stacks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutStacksIdMutationKey() {
  return ['stacks', '/stacks/{id}', 'PUT'] as const
}

export function getPutStacksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStacksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStacksIdMutationKey() {
  return ['stacks', '/stacks/{id}', 'DELETE'] as const
}

export function getDeleteStacksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStacksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).associate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStacksIdAssociate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['associate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStacksIdAssociateMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStacksIdFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
) {
  return ['stacks', '/stacks/{id}/file', toValue(params)] as const
}

export function getStacksIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: Parameters<ReturnType<typeof client.stacks>['file']['get']>[0],
) {
  return {
    queryKey: computed(() => getStacksIdFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stacks(toValue(params))
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStacksIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStacksIdFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stacks>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStacksIdFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stacks(toValue(params))
          .file.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).git.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStacksIdGit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksIdGitMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).git.redeploy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStacksIdGitRedeploy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['redeploy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStacksIdGitRedeployMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).migrate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStacksIdMigrate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['migrate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksIdMigrateMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStacksIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksIdStartMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStacksIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksIdStopMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostStacksCreateKubernetesRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksCreateKubernetesRepositoryMutationOptions<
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

export function usePostStacksCreateKubernetesString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksCreateKubernetesStringMutationOptions<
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

export function usePostStacksCreateKubernetesUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.url.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksCreateKubernetesUrlMutationOptions<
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

export function usePostStacksCreateStandaloneFile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.file.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksCreateStandaloneFileMutationOptions<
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

export function usePostStacksCreateStandaloneRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksCreateStandaloneRepositoryMutationOptions<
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

export function usePostStacksCreateStandaloneString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksCreateStandaloneStringMutationOptions<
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

export function usePostStacksCreateSwarmFile<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.create.swarm.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksCreateSwarmFileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostStacksCreateSwarmRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.swarm.repository.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksCreateSwarmRepositoryMutationOptions<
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

export function usePostStacksCreateSwarmString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.swarm.string.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksCreateSwarmStringMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks.name>[0]>) {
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
      const { data, error } = await client.stacks.name(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStacksNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks.name>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks.name>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStacksNameNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks.webhooks>[0]>) {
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
      const { data, error } = await client.stacks.webhooks(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStacksWebhooksWebhookID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks.webhooks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksWebhooksWebhookIDMutationOptions<TError, TOnMutateResult>(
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

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions(options?: Parameters<typeof client.status.get>[0]) {
  return {
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.get({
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

export function getSystemInfoQueryKey() {
  return ['system', '/system/info'] as const
}

export function getSystemInfoQueryOptions(options?: Parameters<typeof client.system.info.get>[0]) {
  return {
    queryKey: getSystemInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.info.get({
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

export function getSystemNodesQueryKey() {
  return ['system', '/system/nodes'] as const
}

export function getSystemNodesQueryOptions(
  options?: Parameters<typeof client.system.nodes.get>[0],
) {
  return {
    queryKey: getSystemNodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemNodes<
  TData = Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemNodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.nodes.get({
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

export function getSystemStatusQueryKey() {
  return ['system', '/system/status'] as const
}

export function getSystemStatusQueryOptions(
  options?: Parameters<typeof client.system.status.get>[0],
) {
  return {
    queryKey: getSystemStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemStatus<
  TData = Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.status.get({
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

export function usePostSystemUpgrade<
  TError = Exclude<Awaited<ReturnType<typeof client.system.upgrade.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.system.upgrade.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.system.upgrade.post>[0]
            options?: Parameters<typeof client.system.upgrade.post>[1]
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
  const mutationDefaults = getPostSystemUpgradeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemVersionQueryKey() {
  return ['system', '/system/version'] as const
}

export function getSystemVersionQueryOptions(
  options?: Parameters<typeof client.system.version.get>[0],
) {
  return {
    queryKey: getSystemVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.system.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSystemVersion<
  TData = Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
          ReturnType<typeof getSystemVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSystemVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.system.version.get({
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

export function getTagsQueryKey() {
  return ['tags', '/tags'] as const
}

export function getTagsQueryOptions(options?: Parameters<typeof client.tags.get>[0]) {
  return {
    queryKey: getTagsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.get({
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

export function usePostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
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
  const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTagsIdMutationKey() {
  return ['tags', '/tags/{id}', 'DELETE'] as const
}

export function getDeleteTagsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamMembershipsQueryKey() {
  return ['team_memberships', '/team_memberships'] as const
}

export function getTeamMembershipsQueryOptions(
  options?: Parameters<typeof client.team_memberships.get>[0],
) {
  return {
    queryKey: getTeamMembershipsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.team_memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamMemberships<
  TData = Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.team_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamMembershipsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.team_memberships.get({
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

export function usePostTeamMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamMembershipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.team_memberships>[0]>) {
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
      const { data, error } = await client.team_memberships(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team_memberships>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTeamMembershipsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.team_memberships>[0]>) {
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
      const { data, error } = await client.team_memberships(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team_memberships>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTeamMembershipsIdMutationOptions<TError, TOnMutateResult>(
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

export function getTeamsQueryKey(options?: Parameters<typeof client.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams', keyArgs] as const
}

export function getTeamsQueryOptions(options?: Parameters<typeof client.teams.get>[0]) {
  return {
    queryKey: getTeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teams.get({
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

export function usePostTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.teams.post>[0]
            options?: Parameters<typeof client.teams.post>[1]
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
  const mutationDefaults = getPostTeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
  return ['teams', '/teams/{id}', toValue(params)] as const
}

export function getTeamsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTeamsIdMutationKey() {
  return ['teams', '/teams/{id}', 'PUT'] as const
}

export function getPutTeamsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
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
      const { data, error } = await client.teams(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTeamsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTeamsIdMutationKey() {
  return ['teams', '/teams/{id}', 'DELETE'] as const
}

export function getDeleteTeamsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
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
      const { data, error } = await client.teams(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTeamsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamsIdMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{id}/memberships', toValue(params)] as const
}

export function getTeamsIdMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsIdMembershipsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsIdMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsIdMembershipsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .memberships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesQueryKey() {
  return ['templates', '/templates'] as const
}

export function getTemplatesQueryOptions(options?: Parameters<typeof client.templates.get>[0]) {
  return {
    queryKey: getTemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates.get({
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

export function getPostTemplatesIdFileMutationKey() {
  return ['templates', '/templates/{id}/file', 'POST'] as const
}

export function getPostTemplatesIdFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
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
      const { data, error } = await client.templates(toValue(params)).file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesIdFileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesHelmQueryKey(options: Parameters<typeof client.templates.helm.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/helm', keyArgs] as const
}

export function getTemplatesHelmQueryOptions(
  options: Parameters<typeof client.templates.helm.get>[0],
) {
  return {
    queryKey: getTemplatesHelmQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates.helm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesHelm<
  TData = Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.helm.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
          ReturnType<typeof getTemplatesHelmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.templates.helm.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTemplatesHelmQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates.helm.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesHelmCommandQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates.helm>[0]>,
  options: Parameters<ReturnType<typeof client.templates.helm>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/helm/{command}', toValue(params), keyArgs] as const
}

export function getTemplatesHelmCommandQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates.helm>[0]>,
  options: Parameters<ReturnType<typeof client.templates.helm>['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesHelmCommandQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates
        .helm(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesHelmCommand<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates.helm>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesHelmCommandQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.templates.helm>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesHelmCommandQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates
          .helm(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.upload.tls>[0]>) {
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
      const { data, error } = await client.upload.tls(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUploadTlsCertificate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.upload.tls>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.upload.tls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadTlsCertificateMutationOptions<TError, TOnMutateResult>(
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

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return ['users', '/users/{id}', toValue(params)] as const
}

export function getUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUsersIdMutationKey() {
  return ['users', '/users/{id}', 'PUT'] as const
}

export function getPutUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdMutationKey() {
  return ['users', '/users/{id}', 'DELETE'] as const
}

export function getDeleteUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdEffectiveAccessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/effective-access', toValue(params)] as const
}

export function getUsersIdEffectiveAccessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['effective-access']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdEffectiveAccessQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        ['effective-access'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIdEffectiveAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdEffectiveAccessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['effective-access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdEffectiveAccessQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          ['effective-access'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdHelmRepositoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/helm/repositories', toValue(params)] as const
}

export function getUsersIdHelmRepositoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdHelmRepositoriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .helm.repositories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIdHelmRepositories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdHelmRepositoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdHelmRepositoriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .helm.repositories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client
        .users(toValue(params))
        .helm.repositories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdHelmRepositories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdHelmRepositoriesMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['helm']['repositories']>[0]>,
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
        .users(toValue(params))
        .helm.repositories(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdHelmRepositoriesRepositoryID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['helm']['repositories']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdHelmRepositoriesRepositoryIDMutationOptions<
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

export function getUsersIdMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/memberships', toValue(params)] as const
}

export function getUsersIdMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdMembershipsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdMembershipsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .memberships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).passwd.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdPasswd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['passwd']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersIdPasswdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdTokensQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/tokens', toValue(params)] as const
}

export function getUsersIdTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['tokens']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdTokensQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIdTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdTokensQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .tokens.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdTokensMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tokens']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .tokens(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdTokensKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['tokens']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdTokensKeyIDMutationOptions<TError, TOnMutateResult>(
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

export function getUsersAdminCheckQueryKey() {
  return ['users', '/users/admin/check'] as const
}

export function getUsersAdminCheckQueryOptions(
  options?: Parameters<typeof client.users.admin.check.get>[0],
) {
  return {
    queryKey: getUsersAdminCheckQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.admin.check.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersAdminCheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.admin.check.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.admin.check.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.admin.check.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.admin.check.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersAdminCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.admin.check.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersAdminCheckQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.admin.check.get({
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

export function usePostUsersAdminInit<
  TError = Exclude<Awaited<ReturnType<typeof client.users.admin.init.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersAdminInitMutationOptions<TError, TOnMutateResult>()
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

export function getUsersMeQueryOptions(options?: Parameters<typeof client.users.me.get>[0]) {
  return {
    queryKey: getUsersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.me.get({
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

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions(options?: Parameters<typeof client.webhooks.get>[0]) {
  return {
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.get({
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

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'PUT'] as const
}

export function getPutWebhooksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'POST'] as const
}

export function getPostWebhooksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebsocketAttachQueryKey(
  options: Parameters<typeof client.websocket.attach.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/attach', keyArgs] as const
}

export function getWebsocketAttachQueryOptions(
  options: Parameters<typeof client.websocket.attach.get>[0],
) {
  return {
    queryKey: getWebsocketAttachQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.websocket.attach.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebsocketAttach<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.attach.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
          ReturnType<typeof getWebsocketAttachQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.websocket.attach.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebsocketAttachQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.websocket.attach.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebsocketExecQueryKey(options: Parameters<typeof client.websocket.exec.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/exec', keyArgs] as const
}

export function getWebsocketExecQueryOptions(
  options: Parameters<typeof client.websocket.exec.get>[0],
) {
  return {
    queryKey: getWebsocketExecQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.websocket.exec.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebsocketExec<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.exec.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
          ReturnType<typeof getWebsocketExecQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.websocket.exec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebsocketExecQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.websocket.exec.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebsocketKubernetesShellQueryKey(
  options: Parameters<(typeof client.websocket)['kubernetes-shell']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/kubernetes-shell', keyArgs] as const
}

export function getWebsocketKubernetesShellQueryOptions(
  options: Parameters<(typeof client.websocket)['kubernetes-shell']['get']>[0],
) {
  return {
    queryKey: getWebsocketKubernetesShellQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.websocket['kubernetes-shell'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebsocketKubernetesShell<
  TData = Extract<
    Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebsocketKubernetesShellQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.websocket)['kubernetes-shell']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebsocketKubernetesShellQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.websocket['kubernetes-shell'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebsocketPodQueryKey(options: Parameters<typeof client.websocket.pod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/pod', keyArgs] as const
}

export function getWebsocketPodQueryOptions(
  options: Parameters<typeof client.websocket.pod.get>[0],
) {
  return {
    queryKey: getWebsocketPodQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.websocket.pod.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebsocketPod<
  TData = Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.pod.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
          ReturnType<typeof getWebsocketPodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.websocket.pod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebsocketPodQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.websocket.pod.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
