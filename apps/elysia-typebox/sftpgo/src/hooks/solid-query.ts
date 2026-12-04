import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getAdminsKey() {
  return ['admins'] as const
}

export function getApikeysKey() {
  return ['apikeys'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getDefenderKey() {
  return ['defender'] as const
}

export function getDumpdataKey() {
  return ['dumpdata'] as const
}

export function getEventactionsKey() {
  return ['eventactions'] as const
}

export function getEventrulesKey() {
  return ['eventrules'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFoldersKey() {
  return ['folders'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getHealthzKey() {
  return ['healthz'] as const
}

export function getIplistsKey() {
  return ['iplists'] as const
}

export function getLoaddataKey() {
  return ['loaddata'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getQuotasKey() {
  return ['quotas'] as const
}

export function getRetentionKey() {
  return ['retention'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getSharesKey() {
  return ['shares'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getTokenKey() {
  return ['token'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getHealthzQueryKey() {
  return ['healthz', '/healthz'] as const
}

export function getHealthzQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(options?: Parameters<typeof client.healthz.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthzQueryKey>
  >({
    queryKey: getHealthzQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.healthz.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealthz<
  TData = Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthzQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthz.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthzQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSharesIdQueryKey(
  params: Parameters<typeof client.shares>[0],
  options?: Parameters<ReturnType<typeof client.shares>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shares', '/shares/{id}', params, keyArgs] as const
}

export function getSharesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shares>[0],
  options?: Parameters<ReturnType<typeof client.shares>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharesIdQueryKey>
  >({
    queryKey: getSharesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shares(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSharesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.shares>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shares>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostSharesIdMutationKey() {
  return ['shares', '/shares/{id}', 'POST'] as const
}

export function getPostSharesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shares>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.shares>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shares>['post']>[0]
      options?: Parameters<ReturnType<typeof client.shares>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shares(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSharesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shares>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shares>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.shares>['post']>[0]
            options?: Parameters<ReturnType<typeof client.shares>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSharesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSharesIdFilesQueryKey(
  params: Parameters<typeof client.shares>[0],
  options: Parameters<ReturnType<typeof client.shares>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shares', '/shares/{id}/files', params, keyArgs] as const
}

export function getSharesIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shares>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shares>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shares>[0],
  options: Parameters<ReturnType<typeof client.shares>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shares>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharesIdFilesQueryKey>
  >({
    queryKey: getSharesIdFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shares(params)
        .files.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSharesIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shares>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shares>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shares>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shares>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharesIdFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shares>['files']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSharesIdFilesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSharesIdDirsQueryKey(
  params: Parameters<typeof client.shares>[0],
  options?: Parameters<ReturnType<typeof client.shares>['dirs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shares', '/shares/{id}/dirs', params, keyArgs] as const
}

export function getSharesIdDirsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shares>['dirs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shares>['dirs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shares>[0],
  options?: Parameters<ReturnType<typeof client.shares>['dirs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shares>['dirs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSharesIdDirsQueryKey>
  >({
    queryKey: getSharesIdDirsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shares(params)
        .dirs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSharesIdDirs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shares>['dirs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shares>['dirs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shares>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shares>['dirs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSharesIdDirsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shares>['dirs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSharesIdDirsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostSharesIdFileNameMutationKey() {
  return ['shares', '/shares/{id}/{fileName}', 'POST'] as const
}

export function getPostSharesIdFileNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shares>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shares>[0],
  params2: Parameters<ReturnType<typeof client.shares>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.shares>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.shares>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.shares>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharesIdFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shares(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSharesIdFileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shares>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shares>[0],
  params2: () => Parameters<ReturnType<typeof client.shares>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shares>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.shares>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.shares>>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSharesIdFileNameMutationOptions<TError, TOnMutateResult>(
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

export function getTokenQueryKey() {
  return ['token', '/token'] as const
}

export function getTokenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.token.get>>['error'], null>,
>(options?: Parameters<typeof client.token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTokenQueryKey>
  >({
    queryKey: getTokenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createToken<
  TData = Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.token.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.token.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTokenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLogoutQueryKey() {
  return ['logout', '/logout'] as const
}

export function getLogoutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(options?: Parameters<typeof client.logout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogoutQueryKey>
  >({
    queryKey: getLogoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogout<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLogoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logout.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogoutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserTokenQueryKey() {
  return ['user', '/user/token'] as const
}

export function getUserTokenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.token.get>>['error'], null>,
>(options?: Parameters<typeof client.user.token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserTokenQueryKey>
  >({
    queryKey: getUserTokenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserToken<
  TData = Extract<Awaited<ReturnType<typeof client.user.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.token.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.token.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.token.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserTokenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserLogoutQueryKey() {
  return ['user', '/user/logout'] as const
}

export function getUserLogoutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.logout.get>>['error'], null>,
>(options?: Parameters<typeof client.user.logout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.logout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserLogoutQueryKey>
  >({
    queryKey: getUserLogoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserLogout<
  TData = Extract<Awaited<ReturnType<typeof client.user.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.logout.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserLogoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.logout.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserLogoutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminChangepwdMutationKey() {
  return ['admin', '/admin/changepwd', 'PUT'] as const
}

export function getPutAdminChangepwdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.changepwd.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.changepwd.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.changepwd.put>[0]
      options?: Parameters<typeof client.admin.changepwd.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminChangepwdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.changepwd.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminChangepwd<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.changepwd.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.changepwd.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.changepwd.put>[0]
            options?: Parameters<typeof client.admin.changepwd.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminChangepwdMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminProfileQueryKey() {
  return ['admin', '/admin/profile'] as const
}

export function getAdminProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminProfileQueryKey>
  >({
    queryKey: getAdminProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminProfile<
  TData = Extract<Awaited<ReturnType<typeof client.admin.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.profile.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminProfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.profile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminProfileMutationKey() {
  return ['admin', '/admin/profile', 'PUT'] as const
}

export function getPutAdminProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.profile.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.profile.put>[0]
      options?: Parameters<typeof client.admin.profile.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.profile.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.profile.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.profile.put>[0]
            options?: Parameters<typeof client.admin.profile.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdmin2faRecoverycodesQueryKey() {
  return ['admin', '/admin/2fa/recoverycodes'] as const
}

export function getAdmin2faRecoverycodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['2fa']['recoverycodes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdmin2faRecoverycodesQueryKey>
  >({
    queryKey: getAdmin2faRecoverycodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['2fa'].recoverycodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdmin2faRecoverycodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdmin2faRecoverycodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['2fa']['recoverycodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdmin2faRecoverycodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdmin2faRecoverycodesMutationKey() {
  return ['admin', '/admin/2fa/recoverycodes', 'POST'] as const
}

export function getPostAdmin2faRecoverycodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.admin)['2fa']['recoverycodes']['post']>[0]
      options?: Parameters<(typeof client.admin)['2fa']['recoverycodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdmin2faRecoverycodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['2fa'].recoverycodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdmin2faRecoverycodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['2fa']['recoverycodes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.admin)['2fa']['recoverycodes']['post']>[0]
            options?: Parameters<(typeof client.admin)['2fa']['recoverycodes']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdmin2faRecoverycodesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminTotpConfigsQueryKey() {
  return ['admin', '/admin/totp/configs'] as const
}

export function getAdminTotpConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.totp.configs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.totp.configs.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.totp.configs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.totp.configs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTotpConfigsQueryKey>
  >({
    queryKey: getAdminTotpConfigsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.totp.configs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminTotpConfigs<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.totp.configs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.totp.configs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.totp.configs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminTotpConfigsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.totp.configs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminTotpConfigsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminTotpGenerateMutationKey() {
  return ['admin', '/admin/totp/generate', 'POST'] as const
}

export function getPostAdminTotpGenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.totp.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.totp.generate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.totp.generate.post>[0]
      options?: Parameters<typeof client.admin.totp.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTotpGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.totp.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminTotpGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.totp.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.totp.generate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.totp.generate.post>[0]
            options?: Parameters<typeof client.admin.totp.generate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTotpGenerateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminTotpValidateMutationKey() {
  return ['admin', '/admin/totp/validate', 'POST'] as const
}

export function getPostAdminTotpValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.totp.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.totp.validate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.totp.validate.post>[0]
      options?: Parameters<typeof client.admin.totp.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTotpValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.totp.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminTotpValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.totp.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.totp.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.totp.validate.post>[0]
            options?: Parameters<typeof client.admin.totp.validate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTotpValidateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminTotpSaveMutationKey() {
  return ['admin', '/admin/totp/save', 'POST'] as const
}

export function getPostAdminTotpSaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.totp.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.totp.save.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.totp.save.post>[0]
      options?: Parameters<typeof client.admin.totp.save.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTotpSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.totp.save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminTotpSave<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.totp.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.totp.save.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.totp.save.post>[0]
            options?: Parameters<typeof client.admin.totp.save.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminTotpSaveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConnectionsQueryKey() {
  return ['connections', '/connections'] as const
}

export function getConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: Parameters<typeof client.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsQueryKey>
  >({
    queryKey: getConnectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConnections<
  TData = Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteConnectionsConnectionIDMutationKey() {
  return ['connections', '/connections/{connectionID}', 'DELETE'] as const
}

export function getDeleteConnectionsConnectionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsConnectionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteConnectionsConnectionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.connections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConnectionsConnectionIDMutationOptions<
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

export function getIplistsTypeQueryKey(
  params: Parameters<typeof client.iplists>[0],
  options?: Parameters<ReturnType<typeof client.iplists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['iplists', '/iplists/{type}', params, keyArgs] as const
}

export function getIplistsTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.iplists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.iplists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.iplists>[0],
  options?: Parameters<ReturnType<typeof client.iplists>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.iplists>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIplistsTypeQueryKey>
  >({
    queryKey: getIplistsTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .iplists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIplistsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.iplists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.iplists>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.iplists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.iplists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIplistsTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.iplists>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIplistsTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostIplistsTypeMutationKey() {
  return ['iplists', '/iplists/{type}', 'POST'] as const
}

export function getPostIplistsTypeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.iplists>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.iplists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.iplists>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.iplists>['post']>[0]
      options?: Parameters<ReturnType<typeof client.iplists>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIplistsTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.iplists(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIplistsType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.iplists>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.iplists>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.iplists>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.iplists>['post']>[0]
            options?: Parameters<ReturnType<typeof client.iplists>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIplistsTypeMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIplistsTypeIpornetQueryKey(
  params: Parameters<typeof client.iplists>[0],
  params2: Parameters<ReturnType<typeof client.iplists>>[0],
) {
  return ['iplists', '/iplists/{type}/{ipornet}', params, params2] as const
}

export function getIplistsTypeIpornetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.iplists>[0],
  params2: Parameters<ReturnType<typeof client.iplists>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.iplists>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIplistsTypeIpornetQueryKey>
  >({
    queryKey: getIplistsTypeIpornetQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .iplists(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIplistsTypeIpornet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.iplists>[0],
  params2: () => Parameters<ReturnType<typeof client.iplists>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIplistsTypeIpornetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.iplists>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIplistsTypeIpornetQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutIplistsTypeIpornetMutationKey() {
  return ['iplists', '/iplists/{type}/{ipornet}', 'PUT'] as const
}

export function getPutIplistsTypeIpornetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.iplists>[0],
  params2: Parameters<ReturnType<typeof client.iplists>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.iplists>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.iplists>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIplistsTypeIpornetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.iplists(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutIplistsTypeIpornet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.iplists>[0],
  params2: () => Parameters<ReturnType<typeof client.iplists>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.iplists>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.iplists>>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIplistsTypeIpornetMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteIplistsTypeIpornetMutationKey() {
  return ['iplists', '/iplists/{type}/{ipornet}', 'DELETE'] as const
}

export function getDeleteIplistsTypeIpornetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.iplists>[0],
  params2: Parameters<ReturnType<typeof client.iplists>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.iplists>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.iplists>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIplistsTypeIpornetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.iplists(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteIplistsTypeIpornet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.iplists>[0],
  params2: () => Parameters<ReturnType<typeof client.iplists>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.iplists>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.iplists>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.iplists>>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIplistsTypeIpornetMutationOptions<TError, TOnMutateResult>(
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

export function getDefenderHostsQueryKey() {
  return ['defender', '/defender/hosts'] as const
}

export function getDefenderHostsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.defender.hosts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.defender.hosts.get>>['error'], null>,
>(options?: Parameters<typeof client.defender.hosts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.defender.hosts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDefenderHostsQueryKey>
  >({
    queryKey: getDefenderHostsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.defender.hosts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDefenderHosts<
  TData = Extract<Awaited<ReturnType<typeof client.defender.hosts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.defender.hosts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.defender.hosts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDefenderHostsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.defender.hosts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDefenderHostsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDefenderHostsIdQueryKey(params: Parameters<typeof client.defender.hosts>[0]) {
  return ['defender', '/defender/hosts/{id}', params] as const
}

export function getDefenderHostsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.defender.hosts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender.hosts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.defender.hosts>[0],
  options?: Parameters<ReturnType<typeof client.defender.hosts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.defender.hosts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDefenderHostsIdQueryKey>
  >({
    queryKey: getDefenderHostsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.defender
        .hosts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDefenderHostsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.defender.hosts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender.hosts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.defender.hosts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.defender.hosts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDefenderHostsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.defender.hosts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDefenderHostsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteDefenderHostsIdMutationKey() {
  return ['defender', '/defender/hosts/{id}', 'DELETE'] as const
}

export function getDeleteDefenderHostsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender.hosts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.defender.hosts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.defender.hosts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.defender.hosts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.defender.hosts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDefenderHostsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.defender.hosts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDefenderHostsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.defender.hosts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.defender.hosts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.defender.hosts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.defender.hosts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.defender.hosts>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDefenderHostsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRetentionUsersChecksQueryKey() {
  return ['retention', '/retention/users/checks'] as const
}

export function getRetentionUsersChecksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.retention.users.checks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retention.users.checks.get>>['error'], null>,
>(options?: Parameters<typeof client.retention.users.checks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.retention.users.checks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRetentionUsersChecksQueryKey>
  >({
    queryKey: getRetentionUsersChecksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.retention.users.checks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRetentionUsersChecks<
  TData = Extract<
    Awaited<ReturnType<typeof client.retention.users.checks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retention.users.checks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.retention.users.checks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRetentionUsersChecksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retention.users.checks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRetentionUsersChecksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getQuotasUsersScansQueryKey() {
  return ['quotas', '/quotas/users/scans'] as const
}

export function getQuotasUsersScansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.quotas.users.scans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotas.users.scans.get>>['error'], null>,
>(options?: Parameters<typeof client.quotas.users.scans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quotas.users.scans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotasUsersScansQueryKey>
  >({
    queryKey: getQuotasUsersScansQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quotas.users.scans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuotasUsersScans<
  TData = Extract<
    Awaited<ReturnType<typeof client.quotas.users.scans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotas.users.scans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.quotas.users.scans.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuotasUsersScansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quotas.users.scans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuotasUsersScansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostQuotasUsersUsernameScanMutationKey() {
  return ['quotas', '/quotas/users/{username}/scan', 'POST'] as const
}

export function getPostQuotasUsersUsernameScanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotas.users>['scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotas.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotas.users>['scan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.quotas.users>['scan']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quotas.users>['scan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotasUsersUsernameScanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotas.users(params).scan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuotasUsersUsernameScan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotas.users>['scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotas.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotas.users>['scan']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.quotas.users>['scan']['post']>[0]
            options?: Parameters<ReturnType<typeof client.quotas.users>['scan']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuotasUsersUsernameScanMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutQuotasUsersUsernameUsageMutationKey() {
  return ['quotas', '/quotas/users/{username}/usage', 'PUT'] as const
}

export function getPutQuotasUsersUsernameUsageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotas.users>['usage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotas.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotas.users>['usage']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotas.users>['usage']['put']>[0]
      options?: Parameters<ReturnType<typeof client.quotas.users>['usage']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotasUsersUsernameUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotas.users(params).usage.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutQuotasUsersUsernameUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotas.users>['usage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotas.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotas.users>['usage']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.quotas.users>['usage']['put']>[0]
            options?: Parameters<ReturnType<typeof client.quotas.users>['usage']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutQuotasUsersUsernameUsageMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutQuotasUsersUsernameTransferUsageMutationKey() {
  return ['quotas', '/quotas/users/{username}/transfer-usage', 'PUT'] as const
}

export function getPutQuotasUsersUsernameTransferUsageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotas.users>['transfer-usage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotas.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotas.users>['transfer-usage']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotas.users>['transfer-usage']['put']>[0]
      options?: Parameters<ReturnType<typeof client.quotas.users>['transfer-usage']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotasUsersUsernameTransferUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotas.users(params)['transfer-usage'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutQuotasUsersUsernameTransferUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotas.users>['transfer-usage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotas.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotas.users>['transfer-usage']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.quotas.users>['transfer-usage']['put']>[0]
            options?: Parameters<ReturnType<typeof client.quotas.users>['transfer-usage']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutQuotasUsersUsernameTransferUsageMutationOptions<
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

export function getQuotasFoldersScansQueryKey() {
  return ['quotas', '/quotas/folders/scans'] as const
}

export function getQuotasFoldersScansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.quotas.folders.scans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotas.folders.scans.get>>['error'], null>,
>(options?: Parameters<typeof client.quotas.folders.scans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quotas.folders.scans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotasFoldersScansQueryKey>
  >({
    queryKey: getQuotasFoldersScansQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quotas.folders.scans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuotasFoldersScans<
  TData = Extract<
    Awaited<ReturnType<typeof client.quotas.folders.scans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotas.folders.scans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.quotas.folders.scans.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuotasFoldersScansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quotas.folders.scans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuotasFoldersScansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostQuotasFoldersNameScanMutationKey() {
  return ['quotas', '/quotas/folders/{name}/scan', 'POST'] as const
}

export function getPostQuotasFoldersNameScanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotas.folders>['scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotas.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotas.folders>['scan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.quotas.folders>['scan']['post']>[0]
      options?: Parameters<ReturnType<typeof client.quotas.folders>['scan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotasFoldersNameScanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotas.folders(params).scan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuotasFoldersNameScan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotas.folders>['scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotas.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotas.folders>['scan']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.quotas.folders>['scan']['post']>[0]
            options?: Parameters<ReturnType<typeof client.quotas.folders>['scan']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuotasFoldersNameScanMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutQuotasFoldersNameUsageMutationKey() {
  return ['quotas', '/quotas/folders/{name}/usage', 'PUT'] as const
}

export function getPutQuotasFoldersNameUsageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotas.folders>['usage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotas.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotas.folders>['usage']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotas.folders>['usage']['put']>[0]
      options?: Parameters<ReturnType<typeof client.quotas.folders>['usage']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotasFoldersNameUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotas.folders(params).usage.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutQuotasFoldersNameUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotas.folders>['usage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotas.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotas.folders>['usage']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.quotas.folders>['usage']['put']>[0]
            options?: Parameters<ReturnType<typeof client.quotas.folders>['usage']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutQuotasFoldersNameUsageMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersQueryKey(options?: Parameters<typeof client.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders', keyArgs] as const
}

export function getFoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(options?: Parameters<typeof client.folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersQueryKey>
  >({
    queryKey: getFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFolders<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFoldersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostFoldersMutationKey() {
  return ['folders', '/folders', 'POST'] as const
}

export function getPostFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.folders.post>[0]
      options?: Parameters<typeof client.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.folders.post>[0]
            options?: Parameters<typeof client.folders.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFoldersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersNameQueryKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{name}', params, keyArgs] as const
}

export function getFoldersNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersNameQueryKey>
  >({
    queryKey: getFoldersNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFoldersNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutFoldersNameMutationKey() {
  return ['folders', '/folders/{name}', 'PUT'] as const
}

export function getPutFoldersNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.folders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFoldersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutFoldersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.folders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutFoldersNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFoldersNameMutationKey() {
  return ['folders', '/folders/{name}', 'DELETE'] as const
}

export function getDeleteFoldersNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFoldersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFoldersNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function getGroupsNameQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{name}', params, keyArgs] as const
}

export function getGroupsNameQueryOptions<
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
    ReturnType<typeof getGroupsNameQueryKey>
  >({
    queryKey: getGroupsNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutGroupsNameMutationKey() {
  return ['groups', '/groups/{name}', 'PUT'] as const
}

export function getPutGroupsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutGroupsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGroupsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGroupsNameMutationKey() {
  return ['groups', '/groups/{name}', 'DELETE'] as const
}

export function getDeleteGroupsNameMutationOptions<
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
    mutationKey: getDeleteGroupsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRolesQueryKey(options?: Parameters<typeof client.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['roles', '/roles', keyArgs] as const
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
    queryKey: getRolesQueryKey(options),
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

export function getPostRolesMutationKey() {
  return ['roles', '/roles', 'POST'] as const
}

export function getPostRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.roles.post>[0]
      options?: Parameters<typeof client.roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.roles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.roles.post>[0]
            options?: Parameters<typeof client.roles.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRolesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRolesNameQueryKey(params: Parameters<typeof client.roles>[0]) {
  return ['roles', '/roles/{name}', params] as const
}

export function getRolesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.roles>[0],
  options?: Parameters<ReturnType<typeof client.roles>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRolesNameQueryKey>
  >({
    queryKey: getRolesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRolesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.roles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRolesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.roles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRolesNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutRolesNameMutationKey() {
  return ['roles', '/roles/{name}', 'PUT'] as const
}

export function getPutRolesNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.roles>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.roles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRolesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.roles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRolesNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRolesNameMutationKey() {
  return ['roles', '/roles/{name}', 'DELETE'] as const
}

export function getDeleteRolesNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRolesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.roles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.roles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.roles>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRolesNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventactionsQueryKey(options?: Parameters<typeof client.eventactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventactions', '/eventactions', keyArgs] as const
}

export function getEventactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eventactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventactions.get>>['error'], null>,
>(options?: Parameters<typeof client.eventactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eventactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventactionsQueryKey>
  >({
    queryKey: getEventactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eventactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventactions<
  TData = Extract<Awaited<ReturnType<typeof client.eventactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventactions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.eventactions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventactions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventactionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEventactionsMutationKey() {
  return ['eventactions', '/eventactions', 'POST'] as const
}

export function getPostEventactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eventactions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eventactions.post>[0]
      options?: Parameters<typeof client.eventactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventactions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.eventactions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.eventactions.post>[0]
            options?: Parameters<typeof client.eventactions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEventactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventactionsNameQueryKey(
  params: Parameters<typeof client.eventactions>[0],
  options?: Parameters<ReturnType<typeof client.eventactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventactions', '/eventactions/{name}', params, keyArgs] as const
}

export function getEventactionsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eventactions>[0],
  options?: Parameters<ReturnType<typeof client.eventactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventactionsNameQueryKey>
  >({
    queryKey: getEventactionsNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .eventactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventactionsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventactions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.eventactions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventactionsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventactions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventactionsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutEventactionsNameMutationKey() {
  return ['eventactions', '/eventactions/{name}', 'PUT'] as const
}

export function getPutEventactionsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventactions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventactions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eventactions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.eventactions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEventactionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventactions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEventactionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventactions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.eventactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventactions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.eventactions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.eventactions>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutEventactionsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEventactionsNameMutationKey() {
  return ['eventactions', '/eventactions/{name}', 'DELETE'] as const
}

export function getDeleteEventactionsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventactions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eventactions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eventactions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventactionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventactions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEventactionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.eventactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventactions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.eventactions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.eventactions>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEventactionsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventrulesQueryKey(options?: Parameters<typeof client.eventrules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventrules', '/eventrules', keyArgs] as const
}

export function getEventrulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eventrules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventrules.get>>['error'], null>,
>(options?: Parameters<typeof client.eventrules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eventrules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventrulesQueryKey>
  >({
    queryKey: getEventrulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eventrules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventrules<
  TData = Extract<Awaited<ReturnType<typeof client.eventrules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventrules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.eventrules.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventrulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventrules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventrulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEventrulesMutationKey() {
  return ['eventrules', '/eventrules', 'POST'] as const
}

export function getPostEventrulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventrules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eventrules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eventrules.post>[0]
      options?: Parameters<typeof client.eventrules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventrulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventrules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventrules<
  TError = Exclude<Awaited<ReturnType<typeof client.eventrules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.eventrules.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.eventrules.post>[0]
            options?: Parameters<typeof client.eventrules.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEventrulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventrulesNameQueryKey(
  params: Parameters<typeof client.eventrules>[0],
  options?: Parameters<ReturnType<typeof client.eventrules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventrules', '/eventrules/{name}', params, keyArgs] as const
}

export function getEventrulesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventrules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eventrules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.eventrules>[0],
  options?: Parameters<ReturnType<typeof client.eventrules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventrules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventrulesNameQueryKey>
  >({
    queryKey: getEventrulesNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .eventrules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventrulesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eventrules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eventrules>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.eventrules>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventrules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventrulesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eventrules>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventrulesNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutEventrulesNameMutationKey() {
  return ['eventrules', '/eventrules/{name}', 'PUT'] as const
}

export function getPutEventrulesNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eventrules>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventrules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventrules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eventrules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.eventrules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEventrulesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventrules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEventrulesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.eventrules>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.eventrules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventrules>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.eventrules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.eventrules>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutEventrulesNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEventrulesNameMutationKey() {
  return ['eventrules', '/eventrules/{name}', 'DELETE'] as const
}

export function getDeleteEventrulesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventrules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventrules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventrules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eventrules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.eventrules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventrulesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventrules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEventrulesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventrules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.eventrules>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventrules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.eventrules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.eventrules>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEventrulesNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEventrulesRunNameMutationKey() {
  return ['eventrules', '/eventrules/run/{name}', 'POST'] as const
}

export function getPostEventrulesRunNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventrules.run>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eventrules.run>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eventrules.run>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.eventrules.run>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eventrules.run>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventrulesRunNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventrules.run(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventrulesRunName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eventrules.run>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.eventrules.run>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eventrules.run>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.eventrules.run>['post']>[0]
            options?: Parameters<ReturnType<typeof client.eventrules.run>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEventrulesRunNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventsFsQueryKey(options?: Parameters<typeof client.events.fs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/fs', keyArgs] as const
}

export function getEventsFsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.fs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.fs.get>>['error'], null>,
>(options?: Parameters<typeof client.events.fs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.fs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsFsQueryKey>
  >({
    queryKey: getEventsFsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.fs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventsFs<
  TData = Extract<Awaited<ReturnType<typeof client.events.fs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.fs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.fs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsFsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.fs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsFsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventsProviderQueryKey(
  options?: Parameters<typeof client.events.provider.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/provider', keyArgs] as const
}

export function getEventsProviderQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.provider.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.provider.get>>['error'], null>,
>(options?: Parameters<typeof client.events.provider.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.provider.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsProviderQueryKey>
  >({
    queryKey: getEventsProviderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.provider.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventsProvider<
  TData = Extract<Awaited<ReturnType<typeof client.events.provider.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.provider.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.provider.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsProviderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.provider.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsProviderQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventsLogsQueryKey(options?: Parameters<typeof client.events.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/logs', keyArgs] as const
}

export function getEventsLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.events.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsLogsQueryKey>
  >({
    queryKey: getEventsLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventsLogs<
  TData = Extract<Awaited<ReturnType<typeof client.events.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.logs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.logs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsLogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApikeysQueryKey(options?: Parameters<typeof client.apikeys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apikeys', '/apikeys', keyArgs] as const
}

export function getApikeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.get>>['error'], null>,
>(options?: Parameters<typeof client.apikeys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApikeysQueryKey>
  >({
    queryKey: getApikeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apikeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApikeys<
  TData = Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.apikeys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApikeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apikeys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApikeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApikeysMutationKey() {
  return ['apikeys', '/apikeys', 'POST'] as const
}

export function getPostApikeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apikeys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.apikeys.post>[0]
      options?: Parameters<typeof client.apikeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApikeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apikeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.apikeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apikeys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.apikeys.post>[0]
            options?: Parameters<typeof client.apikeys.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApikeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApikeysIdQueryKey(params: Parameters<typeof client.apikeys>[0]) {
  return ['apikeys', '/apikeys/{id}', params] as const
}

export function getApikeysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apikeys>[0],
  options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApikeysIdQueryKey>
  >({
    queryKey: getApikeysIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apikeys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApikeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.apikeys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apikeys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApikeysIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apikeys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApikeysIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApikeysIdMutationKey() {
  return ['apikeys', '/apikeys/{id}', 'PUT'] as const
}

export function getPutApikeysIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apikeys>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apikeys>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apikeys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.apikeys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApikeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apikeys(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApikeysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apikeys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apikeys>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.apikeys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.apikeys>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApikeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApikeysIdMutationKey() {
  return ['apikeys', '/apikeys/{id}', 'DELETE'] as const
}

export function getDeleteApikeysIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apikeys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apikeys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apikeys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApikeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apikeys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApikeysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apikeys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apikeys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apikeys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.apikeys>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApikeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminsQueryKey(options?: Parameters<typeof client.admins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admins', '/admins', keyArgs] as const
}

export function getAdminsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.get>>['error'], null>,
>(options?: Parameters<typeof client.admins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminsQueryKey>
  >({
    queryKey: getAdminsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admins.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admins.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminsMutationKey() {
  return ['admins', '/admins', 'POST'] as const
}

export function getPostAdminsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admins.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admins.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admins.post>[0]
      options?: Parameters<typeof client.admins.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdmins<
  TError = Exclude<Awaited<ReturnType<typeof client.admins.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admins.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admins.post>[0]
            options?: Parameters<typeof client.admins.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminsUsernameQueryKey(params: Parameters<typeof client.admins>[0]) {
  return ['admins', '/admins/{username}', params] as const
}

export function getAdminsUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.admins>[0],
  options?: Parameters<ReturnType<typeof client.admins>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminsUsernameQueryKey>
  >({
    queryKey: getAdminsUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .admins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminsUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.admins>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminsUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admins>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminsUsernameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminsUsernameMutationKey() {
  return ['admins', '/admins/{username}', 'PUT'] as const
}

export function getPutAdminsUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admins>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.admins>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admins>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admins>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminsUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admins(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminsUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admins>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admins>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admins>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admins>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminsUsernameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminsUsernameMutationKey() {
  return ['admins', '/admins/{username}', 'DELETE'] as const
}

export function getDeleteAdminsUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admins>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admins>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admins>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminsUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admins(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminsUsername<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.admins>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admins>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admins>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admins>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admins>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAdminsUsernameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAdminsUsername2faDisableMutationKey() {
  return ['admins', '/admins/{username}/2fa/disable', 'PUT'] as const
}

export function getPutAdminsUsername2faDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admins>['2fa']['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admins>['2fa']['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admins>['2fa']['disable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.admins>['2fa']['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminsUsername2faDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admins(params)['2fa'].disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminsUsername2faDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admins>['2fa']['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admins>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admins>['2fa']['disable']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admins>['2fa']['disable']['put']>[0]
            options?: Parameters<ReturnType<typeof client.admins>['2fa']['disable']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAdminsUsername2faDisableMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminsUsernameForgotPasswordMutationKey() {
  return ['admins', '/admins/{username}/forgot-password', 'POST'] as const
}

export function getPostAdminsUsernameForgotPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admins>['forgot-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admins>['forgot-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admins>['forgot-password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admins>['forgot-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminsUsernameForgotPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admins(params)['forgot-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminsUsernameForgotPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admins>['forgot-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admins>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admins>['forgot-password']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admins>['forgot-password']['post']>[0]
            options?: Parameters<ReturnType<typeof client.admins>['forgot-password']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminsUsernameForgotPasswordMutationOptions<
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

export function getPostAdminsUsernameResetPasswordMutationKey() {
  return ['admins', '/admins/{username}/reset-password', 'POST'] as const
}

export function getPostAdminsUsernameResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admins>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admins>['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admins>['reset-password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admins>['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminsUsernameResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admins(params)['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminsUsernameResetPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admins>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admins>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admins>['reset-password']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admins>['reset-password']['post']>[0]
            options?: Parameters<ReturnType<typeof client.admins>['reset-password']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAdminsUsernameResetPasswordMutationOptions<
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

export function getUsersUsernameQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{username}', params, keyArgs] as const
}

export function getUsersUsernameQueryOptions<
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
    ReturnType<typeof getUsersUsernameQueryKey>
  >({
    queryKey: getUsersUsernameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUsername<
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
          ReturnType<typeof getUsersUsernameQueryKey>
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
    return { ...getUsersUsernameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutUsersUsernameMutationKey() {
  return ['users', '/users/{username}', 'PUT'] as const
}

export function getPutUsersUsernameMutationOptions<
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
    mutationKey: getPutUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUsername<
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
    const mutationDefaults = getPutUsersUsernameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUsersUsernameMutationKey() {
  return ['users', '/users/{username}', 'DELETE'] as const
}

export function getDeleteUsersUsernameMutationOptions<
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
    mutationKey: getDeleteUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersUsername<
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
    const mutationDefaults = getDeleteUsersUsernameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutUsersUsername2faDisableMutationKey() {
  return ['users', '/users/{username}/2fa/disable', 'PUT'] as const
}

export function getPutUsersUsername2faDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['2fa']['disable']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['2fa']['disable']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['2fa']['disable']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['2fa']['disable']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUsername2faDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)['2fa'].disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUsersUsername2faDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['2fa']['disable']['put']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['2fa']['disable']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['2fa']['disable']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['2fa']['disable']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersUsername2faDisableMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersUsernameForgotPasswordMutationKey() {
  return ['users', '/users/{username}/forgot-password', 'POST'] as const
}

export function getPostUsersUsernameForgotPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['forgot-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['forgot-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['forgot-password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['forgot-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUsernameForgotPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)['forgot-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUsernameForgotPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['forgot-password']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['forgot-password']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['forgot-password']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['forgot-password']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUsernameForgotPasswordMutationOptions<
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

export function getPostUsersUsernameResetPasswordMutationKey() {
  return ['users', '/users/{username}/reset-password', 'POST'] as const
}

export function getPostUsersUsernameResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['reset-password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUsernameResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUsernameResetPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['reset-password']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.users>['reset-password']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['reset-password']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['reset-password']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUsernameResetPasswordMutationOptions<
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

export function getDumpdataQueryKey(options?: Parameters<typeof client.dumpdata.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dumpdata', '/dumpdata', keyArgs] as const
}

export function getDumpdataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dumpdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dumpdata.get>>['error'], null>,
>(options?: Parameters<typeof client.dumpdata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dumpdata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDumpdataQueryKey>
  >({
    queryKey: getDumpdataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dumpdata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDumpdata<
  TData = Extract<Awaited<ReturnType<typeof client.dumpdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dumpdata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.dumpdata.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDumpdataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dumpdata.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDumpdataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLoaddataQueryKey(options: Parameters<typeof client.loaddata.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loaddata', '/loaddata', keyArgs] as const
}

export function getLoaddataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.loaddata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loaddata.get>>['error'], null>,
>(options: Parameters<typeof client.loaddata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.loaddata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoaddataQueryKey>
  >({
    queryKey: getLoaddataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loaddata.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLoaddata<
  TData = Extract<Awaited<ReturnType<typeof client.loaddata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loaddata.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.loaddata.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLoaddataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.loaddata.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getLoaddataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostLoaddataMutationKey() {
  return ['loaddata', '/loaddata', 'POST'] as const
}

export function getPostLoaddataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.loaddata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.loaddata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.loaddata.post>[0]
      options?: Parameters<typeof client.loaddata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoaddataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loaddata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLoaddata<
  TError = Exclude<Awaited<ReturnType<typeof client.loaddata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.loaddata.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.loaddata.post>[0]
            options?: Parameters<typeof client.loaddata.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLoaddataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutUserChangepwdMutationKey() {
  return ['user', '/user/changepwd', 'PUT'] as const
}

export function getPutUserChangepwdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.changepwd.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.changepwd.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.changepwd.put>[0]
      options?: Parameters<typeof client.user.changepwd.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserChangepwdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.changepwd.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUserChangepwd<
  TError = Exclude<Awaited<ReturnType<typeof client.user.changepwd.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.changepwd.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.changepwd.put>[0]
            options?: Parameters<typeof client.user.changepwd.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUserChangepwdMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserProfileQueryKey() {
  return ['user', '/user/profile'] as const
}

export function getUserProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.user.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserProfileQueryKey>
  >({
    queryKey: getUserProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserProfile<
  TData = Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.profile.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserProfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.profile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutUserProfileMutationKey() {
  return ['user', '/user/profile', 'PUT'] as const
}

export function getPutUserProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.profile.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.profile.put>[0]
      options?: Parameters<typeof client.user.profile.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.profile.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUserProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.user.profile.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.profile.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.profile.put>[0]
            options?: Parameters<typeof client.user.profile.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUserProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUser2faRecoverycodesQueryKey() {
  return ['user', '/user/2fa/recoverycodes'] as const
}

export function getUser2faRecoverycodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.user)['2fa']['recoverycodes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUser2faRecoverycodesQueryKey>
  >({
    queryKey: getUser2faRecoverycodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user['2fa'].recoverycodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUser2faRecoverycodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUser2faRecoverycodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.user)['2fa']['recoverycodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUser2faRecoverycodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUser2faRecoverycodesMutationKey() {
  return ['user', '/user/2fa/recoverycodes', 'POST'] as const
}

export function getPostUser2faRecoverycodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.user)['2fa']['recoverycodes']['post']>[0]
      options?: Parameters<(typeof client.user)['2fa']['recoverycodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUser2faRecoverycodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user['2fa'].recoverycodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUser2faRecoverycodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.user)['2fa']['recoverycodes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.user)['2fa']['recoverycodes']['post']>[0]
            options?: Parameters<(typeof client.user)['2fa']['recoverycodes']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUser2faRecoverycodesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserTotpConfigsQueryKey() {
  return ['user', '/user/totp/configs'] as const
}

export function getUserTotpConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.totp.configs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.totp.configs.get>>['error'], null>,
>(options?: Parameters<typeof client.user.totp.configs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.totp.configs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserTotpConfigsQueryKey>
  >({
    queryKey: getUserTotpConfigsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.totp.configs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserTotpConfigs<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.totp.configs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.totp.configs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.totp.configs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserTotpConfigsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.totp.configs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserTotpConfigsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserTotpGenerateMutationKey() {
  return ['user', '/user/totp/generate', 'POST'] as const
}

export function getPostUserTotpGenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.totp.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.totp.generate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.totp.generate.post>[0]
      options?: Parameters<typeof client.user.totp.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserTotpGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.totp.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserTotpGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.user.totp.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.totp.generate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.user.totp.generate.post>[0]
            options?: Parameters<typeof client.user.totp.generate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserTotpGenerateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserTotpValidateMutationKey() {
  return ['user', '/user/totp/validate', 'POST'] as const
}

export function getPostUserTotpValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.totp.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.totp.validate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.totp.validate.post>[0]
      options?: Parameters<typeof client.user.totp.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserTotpValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.totp.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserTotpValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.user.totp.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.totp.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.user.totp.validate.post>[0]
            options?: Parameters<typeof client.user.totp.validate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserTotpValidateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserTotpSaveMutationKey() {
  return ['user', '/user/totp/save', 'POST'] as const
}

export function getPostUserTotpSaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.totp.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.totp.save.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.totp.save.post>[0]
      options?: Parameters<typeof client.user.totp.save.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserTotpSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.totp.save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserTotpSave<
  TError = Exclude<Awaited<ReturnType<typeof client.user.totp.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.totp.save.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.totp.save.post>[0]
            options?: Parameters<typeof client.user.totp.save.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserTotpSaveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserSharesQueryKey(options?: Parameters<typeof client.user.shares.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/shares', keyArgs] as const
}

export function getUserSharesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.shares.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.shares.get>>['error'], null>,
>(options?: Parameters<typeof client.user.shares.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.shares.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserSharesQueryKey>
  >({
    queryKey: getUserSharesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.shares.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserShares<
  TData = Extract<Awaited<ReturnType<typeof client.user.shares.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.shares.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.shares.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserSharesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.shares.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserSharesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserSharesMutationKey() {
  return ['user', '/user/shares', 'POST'] as const
}

export function getPostUserSharesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.shares.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.shares.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.shares.post>[0]
      options?: Parameters<typeof client.user.shares.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.shares.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserShares<
  TError = Exclude<Awaited<ReturnType<typeof client.user.shares.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.shares.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.shares.post>[0]
            options?: Parameters<typeof client.user.shares.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserSharesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserSharesIdQueryKey(params: Parameters<typeof client.user.shares>[0]) {
  return ['user', '/user/shares/{id}', params] as const
}

export function getUserSharesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.shares>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.shares>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.shares>[0],
  options?: Parameters<ReturnType<typeof client.user.shares>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.shares>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserSharesIdQueryKey>
  >({
    queryKey: getUserSharesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user
        .shares(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserSharesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.shares>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.shares>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user.shares>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.shares>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserSharesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.shares>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserSharesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutUserSharesIdMutationKey() {
  return ['user', '/user/shares/{id}', 'PUT'] as const
}

export function getPutUserSharesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.shares>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user.shares>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.shares>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user.shares>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user.shares>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserSharesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.shares(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUserSharesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.shares>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user.shares>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.shares>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.user.shares>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.shares>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUserSharesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserSharesIdMutationKey() {
  return ['user', '/user/shares/{id}', 'DELETE'] as const
}

export function getDeleteUserSharesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.shares>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user.shares>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.shares>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.shares>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.shares>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserSharesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.shares(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserSharesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.shares>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user.shares>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.shares>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.shares>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.shares>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUserSharesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserFileActionsCopyMutationKey() {
  return ['user', '/user/file-actions/copy', 'POST'] as const
}

export function getPostUserFileActionsCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['file-actions']['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.user)['file-actions']['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.user)['file-actions']['copy']['post']>[0]
      options?: Parameters<(typeof client.user)['file-actions']['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserFileActionsCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user['file-actions'].copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserFileActionsCopy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['file-actions']['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.user)['file-actions']['copy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.user)['file-actions']['copy']['post']>[0]
            options?: Parameters<(typeof client.user)['file-actions']['copy']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserFileActionsCopyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserFileActionsMoveMutationKey() {
  return ['user', '/user/file-actions/move', 'POST'] as const
}

export function getPostUserFileActionsMoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['file-actions']['move']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.user)['file-actions']['move']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.user)['file-actions']['move']['post']>[0]
      options?: Parameters<(typeof client.user)['file-actions']['move']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserFileActionsMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user['file-actions'].move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserFileActionsMove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user)['file-actions']['move']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.user)['file-actions']['move']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.user)['file-actions']['move']['post']>[0]
            options?: Parameters<(typeof client.user)['file-actions']['move']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserFileActionsMoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserDirsQueryKey(options?: Parameters<typeof client.user.dirs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/dirs', keyArgs] as const
}

export function getUserDirsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.dirs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.dirs.get>>['error'], null>,
>(options?: Parameters<typeof client.user.dirs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.dirs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserDirsQueryKey>
  >({
    queryKey: getUserDirsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.dirs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserDirs<
  TData = Extract<Awaited<ReturnType<typeof client.user.dirs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.dirs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.dirs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserDirsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.dirs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserDirsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserDirsMutationKey() {
  return ['user', '/user/dirs', 'POST'] as const
}

export function getPostUserDirsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.dirs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.dirs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.dirs.post>[0]
      options: Parameters<typeof client.user.dirs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserDirsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.dirs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserDirs<
  TError = Exclude<Awaited<ReturnType<typeof client.user.dirs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.dirs.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.user.dirs.post>[0]
            options: Parameters<typeof client.user.dirs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserDirsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserDirsMutationKey() {
  return ['user', '/user/dirs', 'DELETE'] as const
}

export function getDeleteUserDirsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.dirs.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.dirs.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.dirs.delete>[0]
      options: Parameters<typeof client.user.dirs.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserDirsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.dirs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserDirs<
  TError = Exclude<Awaited<ReturnType<typeof client.user.dirs.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.dirs.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.user.dirs.delete>[0]
            options: Parameters<typeof client.user.dirs.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUserDirsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUserDirsMutationKey() {
  return ['user', '/user/dirs', 'PATCH'] as const
}

export function getPatchUserDirsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.dirs.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.dirs.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.dirs.patch>[0]
      options: Parameters<typeof client.user.dirs.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserDirsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.dirs.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUserDirs<
  TError = Exclude<Awaited<ReturnType<typeof client.user.dirs.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.dirs.patch>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.user.dirs.patch>[0]
            options: Parameters<typeof client.user.dirs.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUserDirsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserFilesQueryKey(options: Parameters<typeof client.user.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/files', keyArgs] as const
}

export function getUserFilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.get>>['error'], null>,
>(options: Parameters<typeof client.user.files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserFilesQueryKey>
  >({
    queryKey: getUserFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.files.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserFiles<
  TData = Extract<Awaited<ReturnType<typeof client.user.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.files.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.files.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUserFilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserFilesMutationKey() {
  return ['user', '/user/files', 'POST'] as const
}

export function getPostUserFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.files.post>[0]
      options?: Parameters<typeof client.user.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.files.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.files.post>[0]
            options?: Parameters<typeof client.user.files.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserFilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUserFilesMutationKey() {
  return ['user', '/user/files', 'DELETE'] as const
}

export function getDeleteUserFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.files.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.files.delete>[0]
      options: Parameters<typeof client.user.files.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.files.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.files.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.user.files.delete>[0]
            options: Parameters<typeof client.user.files.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUserFilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUserFilesMutationKey() {
  return ['user', '/user/files', 'PATCH'] as const
}

export function getPatchUserFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.files.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.files.patch>[0]
      options: Parameters<typeof client.user.files.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.files.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUserFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.files.patch>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.user.files.patch>[0]
            options: Parameters<typeof client.user.files.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUserFilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserFilesUploadMutationKey() {
  return ['user', '/user/files/upload', 'POST'] as const
}

export function getPostUserFilesUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.files.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.files.upload.post>[0]
      options: Parameters<typeof client.user.files.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserFilesUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.files.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserFilesUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.files.upload.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.user.files.upload.post>[0]
            options: Parameters<typeof client.user.files.upload.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserFilesUploadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUserFilesMetadataMutationKey() {
  return ['user', '/user/files/metadata', 'PATCH'] as const
}

export function getPatchUserFilesMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.files.metadata.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.files.metadata.patch>[0]
      options: Parameters<typeof client.user.files.metadata.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserFilesMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.files.metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUserFilesMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.user.files.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.files.metadata.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.user.files.metadata.patch>[0]
            options: Parameters<typeof client.user.files.metadata.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUserFilesMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUserStreamzipMutationKey() {
  return ['user', '/user/streamzip', 'POST'] as const
}

export function getPostUserStreamzipMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.streamzip.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.streamzip.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.streamzip.post>[0]
      options?: Parameters<typeof client.user.streamzip.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserStreamzipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.streamzip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserStreamzip<
  TError = Exclude<Awaited<ReturnType<typeof client.user.streamzip.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.streamzip.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.streamzip.post>[0]
            options?: Parameters<typeof client.user.streamzip.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserStreamzipMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
