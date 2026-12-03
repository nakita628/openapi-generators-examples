import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAppsKey() {
  return ['apps'] as const
}

export function getChangepasswordKey() {
  return ['changepassword'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getRefreshKey() {
  return ['refresh'] as const
}

export function getRegisterKey() {
  return ['register'] as const
}

export function getSendpasswordKey() {
  return ['sendpassword'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getAppsQueryKey(options?: Parameters<typeof client.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps', keyArgs] as const
}

export function getAppsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(options?: Parameters<typeof client.apps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsQueryKey>
  >({
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAppsMutationKey() {
  return ['apps', '/apps', 'POST'] as const
}

export function getPostAppsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.apps.post>[0]
      options: Parameters<typeof client.apps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApps<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.apps.post>[0]
            options: Parameters<typeof client.apps.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAccessInviteAccessTokenQueryKey(
  params: Parameters<typeof client.apps.access.invite>[0],
) {
  return ['apps', '/apps/access/invite/{accessToken}', params] as const
}

export function getAppsAccessInviteAccessTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.access.invite>[0],
  options?: Parameters<ReturnType<typeof client.apps.access.invite>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAccessInviteAccessTokenQueryKey>
  >({
    queryKey: getAppsAccessInviteAccessTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.access
        .invite(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAccessInviteAccessToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps.access.invite>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAccessInviteAccessTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps.access.invite>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAccessInviteAccessTokenQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAppsAccessInviteAccessTokenMutationKey() {
  return ['apps', '/apps/access/invite/{accessToken}', 'DELETE'] as const
}

export function getDeleteAppsAccessInviteAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps.access.invite>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps.access.invite>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apps.access.invite>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAccessInviteAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.access.invite(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAccessInviteAccessToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps.access.invite>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps.access.invite>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.apps.access.invite>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAccessInviteAccessTokenMutationOptions<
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

export function getPostAppsAccessInviteAccessTokenRegisterMutationKey() {
  return ['apps', '/apps/access/invite/{accessToken}/register', 'POST'] as const
}

export function getPostAppsAccessInviteAccessTokenRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps.access.invite>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['register']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps.access.invite>['register']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps.access.invite>['register']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAccessInviteAccessTokenRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.access.invite(params).register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAccessInviteAccessTokenRegister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps.access.invite>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['register']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps.access.invite>['register']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps.access.invite>['register']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAccessInviteAccessTokenRegisterMutationOptions<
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

export function getAppsAppIdQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}', params] as const
}

export function getAppsAppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQueryKey>
  >({
    queryKey: getAppsAppIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAppsAppIdAccessQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/access', params, keyArgs] as const
}

export function getAppsAppIdAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['access']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAccessQueryKey>
  >({
    queryKey: getAppsAppIdAccessQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAccessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['access']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdAccessQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAppsAppIdAccessInviteQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['access']['invite']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/access/invite', params, keyArgs] as const
}

export function getAppsAppIdAccessInviteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['access']['invite']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAccessInviteQueryKey>
  >({
    queryKey: getAppsAppIdAccessInviteQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .access.invite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAccessInvite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAccessInviteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['access']['invite']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdAccessInviteQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdAccessInviteMutationKey() {
  return ['apps', '/apps/{appId}/access/invite', 'POST'] as const
}

export function getPostAppsAppIdAccessInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['access']['invite']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['access']['invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccessInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).access.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdAccessInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['access']['invite']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['access']['invite']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdAccessInviteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdAccessInviteIdMutationKey() {
  return ['apps', '/apps/{appId}/access/invite/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdAccessInviteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['access']['invite']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdAccessInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).access.invite(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdAccessInviteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['access']['invite']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdAccessInviteIdMutationOptions<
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

export function getAppsAppIdAccessProfilesQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/access/profiles', params] as const
}

export function getAppsAppIdAccessProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['access']['profiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['access']['profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAccessProfilesQueryKey>
  >({
    queryKey: getAppsAppIdAccessProfilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .access.profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAccessProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['profiles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAccessProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['access']['profiles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdAccessProfilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdAccessUserIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['access']>[0],
) {
  return ['apps', '/apps/{appId}/access/{userId}', params, params2] as const
}

export function getAppsAppIdAccessUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['access']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAccessUserIdQueryKey>
  >({
    queryKey: getAppsAppIdAccessUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .access(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAccessUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['access']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAccessUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdAccessUserIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdAccessUserIdMutationKey() {
  return ['apps', '/apps/{appId}/access/{userId}', 'POST'] as const
}

export function getPostAppsAppIdAccessUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['access']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccessUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).access(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdAccessUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['access']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdAccessUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdAccessUserIdMutationKey() {
  return ['apps', '/apps/{appId}/access/{userId}', 'DELETE'] as const
}

export function getDeleteAppsAppIdAccessUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['access']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdAccessUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).access(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdAccessUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['access']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdAccessUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdAccountcategoriesIndexQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['accountcategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/accountcategories/', params, keyArgs] as const
}

export function getAppsAppIdAccountcategoriesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['accountcategories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAccountcategoriesIndexQueryKey>
  >({
    queryKey: getAppsAppIdAccountcategoriesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .accountcategories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAccountcategoriesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAccountcategoriesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['accountcategories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdAccountcategoriesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdAccountcategoriesIndexMutationKey() {
  return ['apps', '/apps/{appId}/accountcategories/', 'POST'] as const
}

export function getPostAppsAppIdAccountcategoriesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['accountcategories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['accountcategories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccountcategoriesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).accountcategories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdAccountcategoriesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['accountcategories']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['accountcategories']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdAccountcategoriesIndexMutationOptions<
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

export function getAppsAppIdAccountcategoriesIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['accountcategories']>[0],
) {
  return ['apps', '/apps/{appId}/accountcategories/{id}', params, params2] as const
}

export function getAppsAppIdAccountcategoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['accountcategories']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAccountcategoriesIdQueryKey>
  >({
    queryKey: getAppsAppIdAccountcategoriesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .accountcategories(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAccountcategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['accountcategories']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAccountcategoriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdAccountcategoriesIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdAccountcategoriesIdMutationKey() {
  return ['apps', '/apps/{appId}/accountcategories/{id}', 'POST'] as const
}

export function getPostAppsAppIdAccountcategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['accountcategories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccountcategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .accountcategories(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdAccountcategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['accountcategories']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']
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
    const mutationDefaults = getPostAppsAppIdAccountcategoriesIdMutationOptions<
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

export function getDeleteAppsAppIdAccountcategoriesIdMutationKey() {
  return ['apps', '/apps/{appId}/accountcategories/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdAccountcategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['accountcategories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdAccountcategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .accountcategories(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdAccountcategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['accountcategories']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdAccountcategoriesIdMutationOptions<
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

export function getAppsAppIdAccountingEntriesIndexQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['accounting_entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/accounting_entries/', params, keyArgs] as const
}

export function getAppsAppIdAccountingEntriesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounting_entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounting_entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['accounting_entries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['accounting_entries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAccountingEntriesIndexQueryKey>
  >({
    queryKey: getAppsAppIdAccountingEntriesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .accounting_entries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAccountingEntriesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounting_entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounting_entries']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accounting_entries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAccountingEntriesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['accounting_entries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdAccountingEntriesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdAccountsIndexQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/accounts/', params, keyArgs] as const
}

export function getAppsAppIdAccountsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['accounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAccountsIndexQueryKey>
  >({
    queryKey: getAppsAppIdAccountsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAccountsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAccountsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['accounts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdAccountsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdAccountsIndexMutationKey() {
  return ['apps', '/apps/{appId}/accounts/', 'POST'] as const
}

export function getPostAppsAppIdAccountsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['accounts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccountsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdAccountsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['accounts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['accounts']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdAccountsIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdAccountsBatchMutationKey() {
  return ['apps', '/apps/{appId}/accounts/batch', 'POST'] as const
}

export function getPostAppsAppIdAccountsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['accounts']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['accounts']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccountsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).accounts.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdAccountsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['accounts']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['accounts']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdAccountsBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdAccountsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['accounts']>[0],
) {
  return ['apps', '/apps/{appId}/accounts/{id}', params, params2] as const
}

export function getAppsAppIdAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['accounts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAccountsIdQueryKey>
  >({
    queryKey: getAppsAppIdAccountsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .accounts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['accounts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAccountsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdAccountsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdAccountsIdMutationKey() {
  return ['apps', '/apps/{appId}/accounts/{id}', 'POST'] as const
}

export function getPostAppsAppIdAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).accounts(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdAccountsIdMutationKey() {
  return ['apps', '/apps/{appId}/accounts/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).accounts(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['accounts']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdApikeysQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['apikeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/apikeys', params, keyArgs] as const
}

export function getAppsAppIdApikeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['apikeys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdApikeysQueryKey>
  >({
    queryKey: getAppsAppIdApikeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .apikeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdApikeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdApikeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['apikeys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdApikeysQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostAppsAppIdApikeysMutationKey() {
  return ['apps', '/apps/{appId}/apikeys', 'POST'] as const
}

export function getPostAppsAppIdApikeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['apikeys']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['apikeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdApikeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).apikeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['apikeys']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['apikeys']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdApikeysMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdApikeysIdMutationKey() {
  return ['apps', '/apps/{appId}/apikeys/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdApikeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['apikeys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdApikeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).apikeys(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdApikeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['apikeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdApikeysIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdApipartnersQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['apipartners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/apipartners', params, keyArgs] as const
}

export function getAppsAppIdApipartnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apipartners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apipartners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['apipartners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['apipartners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdApipartnersQueryKey>
  >({
    queryKey: getAppsAppIdApipartnersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .apipartners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdApipartners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apipartners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apipartners']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['apipartners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdApipartnersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['apipartners']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdApipartnersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdAttachmentsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/attachments', params, keyArgs] as const
}

export function getAppsAppIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['attachments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAttachmentsQueryKey>
  >({
    queryKey: getAppsAppIdAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAttachmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['attachments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdAttachmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAppsAppIdAttachmentsMutationKey() {
  return ['apps', '/apps/{appId}/attachments', 'PUT'] as const
}

export function getPutAppsAppIdAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['attachments']['put']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['attachments']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppsAppIdAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).attachments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAppsAppIdAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['attachments']['put']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['attachments']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppsAppIdAttachmentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdAttachmentsMutationKey() {
  return ['apps', '/apps/{appId}/attachments', 'POST'] as const
}

export function getPostAppsAppIdAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['attachments']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['attachments']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['attachments']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdAttachmentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdAttachmentsDownloadQueryKey(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['attachments']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/attachments/download', params, keyArgs] as const
}

export function getAppsAppIdAttachmentsDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['attachments']['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAttachmentsDownloadQueryKey>
  >({
    queryKey: getAppsAppIdAttachmentsDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .attachments.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAttachmentsDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAttachmentsDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['attachments']['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdAttachmentsDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdAttachmentsSapDownloadQueryKey(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/attachments/sap-download', params, keyArgs] as const
}

export function getAppsAppIdAttachmentsSapDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAttachmentsSapDownloadQueryKey>
  >({
    queryKey: getAppsAppIdAttachmentsSapDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .attachments['sap-download'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAttachmentsSapDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAttachmentsSapDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdAttachmentsSapDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdAttachmentsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['attachments']>[0],
) {
  return ['apps', '/apps/{appId}/attachments/{id}', params, params2] as const
}

export function getAppsAppIdAttachmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['attachments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAttachmentsIdQueryKey>
  >({
    queryKey: getAppsAppIdAttachmentsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .attachments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAttachmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['attachments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAttachmentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdAttachmentsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdAttachmentsIdMutationKey() {
  return ['apps', '/apps/{appId}/attachments/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdAttachmentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['attachments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdAttachmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).attachments(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdAttachmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['attachments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdAttachmentsIdMutationOptions<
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

export function getAppsAppIdAttachmentsIdPdfQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/attachments/{id}/pdf', params, params2, keyArgs] as const
}

export function getAppsAppIdAttachmentsIdPdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['attachments']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdAttachmentsIdPdfQueryKey>
  >({
    queryKey: getAppsAppIdAttachmentsIdPdfQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .attachments(params2)
        .pdf.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdAttachmentsIdPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['attachments']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdAttachmentsIdPdfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdAttachmentsIdPdfQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdBankdetailsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['bankdetails']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/bankdetails', params, keyArgs] as const
}

export function getAppsAppIdBankdetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['bankdetails']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdBankdetailsQueryKey>
  >({
    queryKey: getAppsAppIdBankdetailsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .bankdetails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdBankdetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdBankdetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['bankdetails']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdBankdetailsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdBankdetailsMutationKey() {
  return ['apps', '/apps/{appId}/bankdetails', 'POST'] as const
}

export function getPostAppsAppIdBankdetailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['bankdetails']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['bankdetails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdBankdetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).bankdetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdBankdetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['bankdetails']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['bankdetails']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdBankdetailsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdBankdetailsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['bankdetails']>[0],
) {
  return ['apps', '/apps/{appId}/bankdetails/{id}', params, params2] as const
}

export function getAppsAppIdBankdetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['bankdetails']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdBankdetailsIdQueryKey>
  >({
    queryKey: getAppsAppIdBankdetailsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .bankdetails(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdBankdetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['bankdetails']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdBankdetailsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdBankdetailsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdBankdetailsIdMutationKey() {
  return ['apps', '/apps/{appId}/bankdetails/{id}', 'POST'] as const
}

export function getPostAppsAppIdBankdetailsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['bankdetails']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdBankdetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).bankdetails(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdBankdetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['bankdetails']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']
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
    const mutationDefaults = getPostAppsAppIdBankdetailsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdBankdetailsIdMutationKey() {
  return ['apps', '/apps/{appId}/bankdetails/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdBankdetailsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['bankdetails']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdBankdetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).bankdetails(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdBankdetailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['bankdetails']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdBankdetailsIdMutationOptions<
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

export function getAppsAppIdBanksIndexQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/banks/', params] as const
}

export function getAppsAppIdBanksIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['banks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdBanksIndexQueryKey>
  >({
    queryKey: getAppsAppIdBanksIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .banks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdBanksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdBanksIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['banks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdBanksIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdBanksIndexMutationKey() {
  return ['apps', '/apps/{appId}/banks/', 'DELETE'] as const
}

export function getDeleteAppsAppIdBanksIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['banks']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['banks']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdBanksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).banks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdBanksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['banks']['delete']>[0]
            options: Parameters<ReturnType<typeof client.apps>['banks']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdBanksIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdBanksConnectQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/banks/connect', params] as const
}

export function getAppsAppIdBanksConnectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['connect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['connect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['banks']['connect']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['connect']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdBanksConnectQueryKey>
  >({
    queryKey: getAppsAppIdBanksConnectQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .banks.connect.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdBanksConnect<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['connect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['connect']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['connect']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdBanksConnectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['banks']['connect']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdBanksConnectQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdBanksSynchronizeMutationKey() {
  return ['apps', '/apps/{appId}/banks/synchronize', 'POST'] as const
}

export function getPostAppsAppIdBanksSynchronizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['synchronize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['synchronize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['banks']['synchronize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['banks']['synchronize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdBanksSynchronizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).banks.synchronize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdBanksSynchronize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['synchronize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['synchronize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['banks']['synchronize']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['banks']['synchronize']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdBanksSynchronizeMutationOptions<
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

export function getAppsAppIdBanksIdFunnelEditQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['banks']>[0],
) {
  return ['apps', '/apps/{appId}/banks/{id}/funnel/edit', params, params2] as const
}

export function getAppsAppIdBanksIdFunnelEditQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['banks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdBanksIdFunnelEditQueryKey>
  >({
    queryKey: getAppsAppIdBanksIdFunnelEditQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .banks(params2)
        .funnel.edit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdBanksIdFunnelEdit<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['banks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdBanksIdFunnelEditQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdBanksIdFunnelEditQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdBanksIdFunnelSyncQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['banks']>[0],
) {
  return ['apps', '/apps/{appId}/banks/{id}/funnel/sync', params, params2] as const
}

export function getAppsAppIdBanksIdFunnelSyncQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['banks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdBanksIdFunnelSyncQueryKey>
  >({
    queryKey: getAppsAppIdBanksIdFunnelSyncQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .banks(params2)
        .funnel.sync.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdBanksIdFunnelSync<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['banks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdBanksIdFunnelSyncQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdBanksIdFunnelSyncQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdBanksIdFunnelValidateQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['banks']>[0],
) {
  return ['apps', '/apps/{appId}/banks/{id}/funnel/validate', params, params2] as const
}

export function getAppsAppIdBanksIdFunnelValidateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['banks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdBanksIdFunnelValidateQueryKey>
  >({
    queryKey: getAppsAppIdBanksIdFunnelValidateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .banks(params2)
        .funnel.validate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdBanksIdFunnelValidate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['banks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdBanksIdFunnelValidateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdBanksIdFunnelValidateQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdBanksIdSelectAccountsMutationKey() {
  return ['apps', '/apps/{appId}/banks/{id}/select_accounts', 'POST'] as const
}

export function getPostAppsAppIdBanksIdSelectAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['banks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdBanksIdSelectAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .banks(params2)
        .select_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdBanksIdSelectAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['banks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']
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
    const mutationDefaults = getPostAppsAppIdBanksIdSelectAccountsMutationOptions<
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

export function getAppsAppIdCashflowsourcesIndexQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/cashflowsources/', params, keyArgs] as const
}

export function getAppsAppIdCashflowsourcesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdCashflowsourcesIndexQueryKey>
  >({
    queryKey: getAppsAppIdCashflowsourcesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .cashflowsources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdCashflowsourcesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdCashflowsourcesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdCashflowsourcesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdCashflowsourcesIndexMutationKey() {
  return ['apps', '/apps/{appId}/cashflowsources/', 'POST'] as const
}

export function getPostAppsAppIdCashflowsourcesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdCashflowsourcesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).cashflowsources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdCashflowsourcesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdCashflowsourcesIndexMutationOptions<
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

export function getAppsAppIdCashflowsourcesIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0],
) {
  return ['apps', '/apps/{appId}/cashflowsources/{id}', params, params2] as const
}

export function getAppsAppIdCashflowsourcesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdCashflowsourcesIdQueryKey>
  >({
    queryKey: getAppsAppIdCashflowsourcesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .cashflowsources(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdCashflowsourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdCashflowsourcesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdCashflowsourcesIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdCashflowsourcesIdMutationKey() {
  return ['apps', '/apps/{appId}/cashflowsources/{id}', 'POST'] as const
}

export function getPostAppsAppIdCashflowsourcesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdCashflowsourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).cashflowsources(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdCashflowsourcesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']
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
    const mutationDefaults = getPostAppsAppIdCashflowsourcesIdMutationOptions<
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

export function getDeleteAppsAppIdCashflowsourcesIdMutationKey() {
  return ['apps', '/apps/{appId}/cashflowsources/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdCashflowsourcesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdCashflowsourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .cashflowsources(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdCashflowsourcesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdCashflowsourcesIdMutationOptions<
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

export function getPostAppsAppIdContactsMergeMutationKey() {
  return ['apps', '/apps/{appId}/contacts/merge', 'POST'] as const
}

export function getPostAppsAppIdContactsMergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['contacts']['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['contacts']['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['contacts']['merge']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['contacts']['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdContactsMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).contacts.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdContactsMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['contacts']['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['contacts']['merge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['contacts']['merge']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['contacts']['merge']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdContactsMergeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdEmailBatchMutationKey() {
  return ['apps', '/apps/{appId}/email/batch', 'POST'] as const
}

export function getPostAppsAppIdEmailBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['email']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['email']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['email']['batch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['email']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdEmailBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).email.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdEmailBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['email']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['email']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['email']['batch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['email']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdEmailBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdEmailDocumentMutationKey() {
  return ['apps', '/apps/{appId}/email/document', 'POST'] as const
}

export function getPostAppsAppIdEmailDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['email']['document']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['email']['document']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['email']['document']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['email']['document']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdEmailDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).email.document.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdEmailDocument<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['email']['document']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['email']['document']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['email']['document']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['email']['document']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdEmailDocumentMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdEstablishmentsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['establishments']>[0],
) {
  return ['apps', '/apps/{appId}/establishments/{id}', params, params2] as const
}

export function getAppsAppIdEstablishmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['establishments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdEstablishmentsIdQueryKey>
  >({
    queryKey: getAppsAppIdEstablishmentsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .establishments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdEstablishmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['establishments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdEstablishmentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdEstablishmentsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdEstablishmentsIdMutationKey() {
  return ['apps', '/apps/{appId}/establishments/{id}', 'POST'] as const
}

export function getPostAppsAppIdEstablishmentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['establishments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdEstablishmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).establishments(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdEstablishmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['establishments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['establishments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['establishments']>['post']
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
    const mutationDefaults = getPostAppsAppIdEstablishmentsIdMutationOptions<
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

export function getDeleteAppsAppIdEstablishmentsIdMutationKey() {
  return ['apps', '/apps/{appId}/establishments/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdEstablishmentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['establishments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdEstablishmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .establishments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdEstablishmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['establishments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdEstablishmentsIdMutationOptions<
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

export function getAppsAppIdExportsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['exports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/exports', params, keyArgs] as const
}

export function getAppsAppIdExportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['exports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdExportsQueryKey>
  >({
    queryKey: getAppsAppIdExportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .exports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdExports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdExportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['exports']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdExportsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostAppsAppIdExportsMutationKey() {
  return ['apps', '/apps/{appId}/exports', 'POST'] as const
}

export function getPostAppsAppIdExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['exports']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['exports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['exports']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['exports']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdExportsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdExportsAcdComptaQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/exports/acd_compta', params] as const
}

export function getAppsAppIdExportsAcdComptaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdExportsAcdComptaQueryKey>
  >({
    queryKey: getAppsAppIdExportsAcdComptaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .exports.acd_compta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdExportsAcdCompta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdExportsAcdComptaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdExportsAcdComptaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdExportsAcdComptaMutationKey() {
  return ['apps', '/apps/{appId}/exports/acd_compta', 'POST'] as const
}

export function getPostAppsAppIdExportsAcdComptaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdExportsAcdComptaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).exports.acd_compta.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdExportsAcdCompta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdExportsAcdComptaMutationOptions<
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

export function getAppsAppIdExportsDownloadQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['exports']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/exports/download', params, keyArgs] as const
}

export function getAppsAppIdExportsDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['exports']['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdExportsDownloadQueryKey>
  >({
    queryKey: getAppsAppIdExportsDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .exports.download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdExportsDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdExportsDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['exports']['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdExportsDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdExportsMonthsQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/exports/months', params] as const
}

export function getAppsAppIdExportsMonthsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['months']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['months']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['exports']['months']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['months']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdExportsMonthsQueryKey>
  >({
    queryKey: getAppsAppIdExportsMonthsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .exports.months.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdExportsMonths<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['months']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['months']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['months']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdExportsMonthsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['exports']['months']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdExportsMonthsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdExportsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['exports']>[0],
) {
  return ['apps', '/apps/{appId}/exports/{id}', params, params2] as const
}

export function getAppsAppIdExportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['exports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdExportsIdQueryKey>
  >({
    queryKey: getAppsAppIdExportsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .exports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdExportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['exports']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdExportsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdExportsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdExportsIdMutationKey() {
  return ['apps', '/apps/{appId}/exports/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdExportsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['exports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdExportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).exports(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdExportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['exports']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdExportsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdInvoicesQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/invoices', params, keyArgs] as const
}

export function getAppsAppIdInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdInvoicesQueryKey>
  >({
    queryKey: getAppsAppIdInvoicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdInvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['invoices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdInvoicesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostAppsAppIdInvoicesMutationKey() {
  return ['apps', '/apps/{appId}/invoices', 'POST'] as const
}

export function getPostAppsAppIdInvoicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['invoices']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['invoices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdInvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['invoices']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['invoices']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdInvoicesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdInvoicesBatchMutationKey() {
  return ['apps', '/apps/{appId}/invoices/batch', 'POST'] as const
}

export function getPostAppsAppIdInvoicesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).invoices.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdInvoicesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdInvoicesBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdInvoicesBatchMutationKey() {
  return ['apps', '/apps/{appId}/invoices/batch', 'DELETE'] as const
}

export function getDeleteAppsAppIdInvoicesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdInvoicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).invoices.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdInvoicesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['delete']>[0]
            options: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdInvoicesBatchMutationOptions<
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

export function getAppsAppIdInvoicesDownloadQueryKey(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['invoices']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/invoices/download', params, keyArgs] as const
}

export function getAppsAppIdInvoicesDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['invoices']['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdInvoicesDownloadQueryKey>
  >({
    queryKey: getAppsAppIdInvoicesDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .invoices.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdInvoicesDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdInvoicesDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['invoices']['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdInvoicesDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdInvoicesFreshMutationKey() {
  return ['apps', '/apps/{appId}/invoices/fresh', 'POST'] as const
}

export function getPostAppsAppIdInvoicesFreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['fresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['fresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['invoices']['fresh']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['invoices']['fresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesFreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).invoices.fresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdInvoicesFresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['fresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['fresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['invoices']['fresh']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['invoices']['fresh']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdInvoicesFreshMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdInvoicesNextnumberQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/invoices/nextnumber', params, keyArgs] as const
}

export function getAppsAppIdInvoicesNextnumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdInvoicesNextnumberQueryKey>
  >({
    queryKey: getAppsAppIdInvoicesNextnumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .invoices.nextnumber.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdInvoicesNextnumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdInvoicesNextnumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdInvoicesNextnumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdInvoicesStatisticsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['statistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/invoices/statistics', params, keyArgs] as const
}

export function getAppsAppIdInvoicesStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdInvoicesStatisticsQueryKey>
  >({
    queryKey: getAppsAppIdInvoicesStatisticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .invoices.statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdInvoicesStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdInvoicesStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['invoices']['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdInvoicesStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdInvoicesIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return ['apps', '/apps/{appId}/invoices/{id}', params, params2] as const
}

export function getAppsAppIdInvoicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdInvoicesIdQueryKey>
  >({
    queryKey: getAppsAppIdInvoicesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .invoices(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdInvoicesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdInvoicesIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdInvoicesIdMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).invoices(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdInvoicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdInvoicesIdMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).invoices(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdInvoicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdInvoicesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).invoices(params2).attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdInvoicesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']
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
    const mutationDefaults = getPostAppsAppIdInvoicesIdAttachMutationOptions<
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

export function getDeleteAppsAppIdInvoicesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdInvoicesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdInvoicesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .invoices(params2)
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdInvoicesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdInvoicesIdAttachMutationOptions<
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

export function getPostAppsAppIdInvoicesIdAvoidMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/avoid', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdAvoidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdAvoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).invoices(params2).avoid.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdInvoicesIdAvoid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']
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
    const mutationDefaults = getPostAppsAppIdInvoicesIdAvoidMutationOptions<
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

export function getPostAppsAppIdInvoicesIdDuplicateMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/duplicate', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .invoices(params2)
        .duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdInvoicesIdDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']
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
    const mutationDefaults = getPostAppsAppIdInvoicesIdDuplicateMutationOptions<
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

export function getPostAppsAppIdInvoicesIdFinalizeMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/finalize', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdFinalizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .invoices(params2)
        .finalize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdInvoicesIdFinalize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']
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
    const mutationDefaults = getPostAppsAppIdInvoicesIdFinalizeMutationOptions<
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

export function getAppsAppIdInvoicesIdPdfQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/invoices/{id}/pdf', params, params2, keyArgs] as const
}

export function getAppsAppIdInvoicesIdPdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdInvoicesIdPdfQueryKey>
  >({
    queryKey: getAppsAppIdInvoicesIdPdfQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .invoices(params2)
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdInvoicesIdPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdInvoicesIdPdfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdInvoicesIdPdfQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdInvoicesIdPreviewJpgQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/invoices/{id}/preview.jpg', params, params2, keyArgs] as const
}

export function getAppsAppIdInvoicesIdPreviewJpgQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdInvoicesIdPreviewJpgQueryKey>
  >({
    queryKey: getAppsAppIdInvoicesIdPreviewJpgQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .invoices(params2)
        ['preview.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdInvoicesIdPreviewJpg<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdInvoicesIdPreviewJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdInvoicesIdPreviewJpgQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdInvoicesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/tag', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).invoices(params2).tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdInvoicesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']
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
    const mutationDefaults = getPostAppsAppIdInvoicesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdInvoicesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/tag', 'DELETE'] as const
}

export function getDeleteAppsAppIdInvoicesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdInvoicesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).invoices(params2).tag.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdInvoicesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdInvoicesIdTagMutationOptions<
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

export function getPostAppsAppIdInvoicesIdUpdatestatusMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/updatestatus', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdUpdatestatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['invoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdUpdatestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .invoices(params2)
        .updatestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdInvoicesIdUpdatestatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']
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
    const mutationDefaults = getPostAppsAppIdInvoicesIdUpdatestatusMutationOptions<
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

export function getAppsAppIdLogsAutoreconcileIndexQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/logs/autoreconcile/', params, keyArgs] as const
}

export function getAppsAppIdLogsAutoreconcileIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdLogsAutoreconcileIndexQueryKey>
  >({
    queryKey: getAppsAppIdLogsAutoreconcileIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .logs.autoreconcile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdLogsAutoreconcileIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdLogsAutoreconcileIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdLogsAutoreconcileIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdLogsAutoreconcileIndexMutationKey() {
  return ['apps', '/apps/{appId}/logs/autoreconcile/', 'POST'] as const
}

export function getPostAppsAppIdLogsAutoreconcileIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdLogsAutoreconcileIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).logs.autoreconcile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdLogsAutoreconcileIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdLogsAutoreconcileIndexMutationOptions<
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

export function getDeleteAppsAppIdLogsAutoreconcileIndexMutationKey() {
  return ['apps', '/apps/{appId}/logs/autoreconcile/', 'DELETE'] as const
}

export function getDeleteAppsAppIdLogsAutoreconcileIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdLogsAutoreconcileIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).logs.autoreconcile.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdLogsAutoreconcileIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdLogsAutoreconcileIndexMutationOptions<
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

export function getAppsAppIdOrganizationQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/organization', params] as const
}

export function getAppsAppIdOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['organization']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdOrganizationQueryKey>
  >({
    queryKey: getAppsAppIdOrganizationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .organization.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdOrganizationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['organization']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdOrganizationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdOrganizationMutationKey() {
  return ['apps', '/apps/{appId}/organization', 'POST'] as const
}

export function getPostAppsAppIdOrganizationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['organization']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['organization']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).organization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['organization']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['organization']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdOrganizationMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdOrganizationsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['organizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/organizations', params, keyArgs] as const
}

export function getAppsAppIdOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['organizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdOrganizationsQueryKey>
  >({
    queryKey: getAppsAppIdOrganizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .organizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdOrganizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdOrganizationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['organizations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdOrganizationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdOrganizationsMutationKey() {
  return ['apps', '/apps/{appId}/organizations', 'POST'] as const
}

export function getPostAppsAppIdOrganizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['organizations']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['organizations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdOrganizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['organizations']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['organizations']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdOrganizationsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdOrganizationsBatchMutationKey() {
  return ['apps', '/apps/{appId}/organizations/batch', 'POST'] as const
}

export function getPostAppsAppIdOrganizationsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['organizations']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['organizations']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdOrganizationsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).organizations.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdOrganizationsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['organizations']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['organizations']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdOrganizationsBatchMutationOptions<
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

export function getAppsAppIdOrganizationsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['organizations']>[0],
) {
  return ['apps', '/apps/{appId}/organizations/{id}', params, params2] as const
}

export function getAppsAppIdOrganizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['organizations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdOrganizationsIdQueryKey>
  >({
    queryKey: getAppsAppIdOrganizationsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .organizations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdOrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['organizations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdOrganizationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdOrganizationsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdOrganizationsIdMutationKey() {
  return ['apps', '/apps/{appId}/organizations/{id}', 'POST'] as const
}

export function getPostAppsAppIdOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['organizations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).organizations(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdOrganizationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['organizations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['organizations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['organizations']>['post']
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
    const mutationDefaults = getPostAppsAppIdOrganizationsIdMutationOptions<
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

export function getDeleteAppsAppIdOrganizationsIdMutationKey() {
  return ['apps', '/apps/{appId}/organizations/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['organizations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).organizations(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdOrganizationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['organizations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdOrganizationsIdMutationOptions<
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

export function getAppsAppIdOrganizationsIdRestoreQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['organizations']>[0],
) {
  return ['apps', '/apps/{appId}/organizations/{id}/restore', params, params2] as const
}

export function getAppsAppIdOrganizationsIdRestoreQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['organizations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdOrganizationsIdRestoreQueryKey>
  >({
    queryKey: getAppsAppIdOrganizationsIdRestoreQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .organizations(params2)
        .restore.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdOrganizationsIdRestore<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['organizations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdOrganizationsIdRestoreQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdOrganizationsIdRestoreQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdPaymentsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/payments', params, keyArgs] as const
}

export function getAppsAppIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPaymentsQueryKey>
  >({
    queryKey: getAppsAppIdPaymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['payments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdPaymentsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAppsAppIdPaymentsRecipeBookQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/payments/recipe_book', params] as const
}

export function getAppsAppIdPaymentsRecipeBookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPaymentsRecipeBookQueryKey>
  >({
    queryKey: getAppsAppIdPaymentsRecipeBookQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .payments.recipe_book.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPaymentsRecipeBook<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPaymentsRecipeBookQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdPaymentsRecipeBookQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdPaymentsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['payments']>[0],
) {
  return ['apps', '/apps/{appId}/payments/{id}', params, params2] as const
}

export function getAppsAppIdPaymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['payments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPaymentsIdQueryKey>
  >({
    queryKey: getAppsAppIdPaymentsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .payments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['payments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPaymentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdPaymentsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdPaymentsIdMutationKey() {
  return ['apps', '/apps/{appId}/payments/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdPaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['payments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).payments(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['payments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['payments']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdPaymentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdPersonsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['persons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/persons', params, keyArgs] as const
}

export function getAppsAppIdPersonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['persons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPersonsQueryKey>
  >({
    queryKey: getAppsAppIdPersonsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .persons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPersons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPersonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['persons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdPersonsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostAppsAppIdPersonsMutationKey() {
  return ['apps', '/apps/{appId}/persons', 'POST'] as const
}

export function getPostAppsAppIdPersonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['persons']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['persons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPersonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).persons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdPersons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['persons']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['persons']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdPersonsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdPersonsBatchMutationKey() {
  return ['apps', '/apps/{appId}/persons/batch', 'POST'] as const
}

export function getPostAppsAppIdPersonsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['persons']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['persons']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPersonsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).persons.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdPersonsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['persons']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['persons']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdPersonsBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdPersonsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['persons']>[0],
) {
  return ['apps', '/apps/{appId}/persons/{id}', params, params2] as const
}

export function getAppsAppIdPersonsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['persons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPersonsIdQueryKey>
  >({
    queryKey: getAppsAppIdPersonsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .persons(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPersonsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPersonsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdPersonsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdPersonsIdMutationKey() {
  return ['apps', '/apps/{appId}/persons/{id}', 'POST'] as const
}

export function getPostAppsAppIdPersonsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['persons']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPersonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).persons(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdPersonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdPersonsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdPersonsIdMutationKey() {
  return ['apps', '/apps/{appId}/persons/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdPersonsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['persons']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPersonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).persons(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdPersonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdPersonsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdPersonsIdRestoreQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['persons']>[0],
) {
  return ['apps', '/apps/{appId}/persons/{id}/restore', params, params2] as const
}

export function getAppsAppIdPersonsIdRestoreQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['persons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPersonsIdRestoreQueryKey>
  >({
    queryKey: getAppsAppIdPersonsIdRestoreQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .persons(params2)
        .restore.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPersonsIdRestore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPersonsIdRestoreQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdPersonsIdRestoreQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdPingQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/ping', params] as const
}

export function getAppsAppIdPingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['ping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['ping']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['ping']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['ping']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPingQueryKey>
  >({
    queryKey: getAppsAppIdPingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .ping.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['ping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['ping']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['ping']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['ping']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdPingQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAppsAppIdProductcategoryQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['productcategory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/productcategory', params, keyArgs] as const
}

export function getAppsAppIdProductcategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['productcategory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdProductcategoryQueryKey>
  >({
    queryKey: getAppsAppIdProductcategoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .productcategory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdProductcategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdProductcategoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['productcategory']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdProductcategoryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdProductcategoryMutationKey() {
  return ['apps', '/apps/{appId}/productcategory', 'POST'] as const
}

export function getPostAppsAppIdProductcategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['productcategory']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['productcategory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductcategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).productcategory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProductcategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['productcategory']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['productcategory']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdProductcategoryMutationOptions<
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

export function getAppsAppIdProductcategoryIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productcategory']>[0],
) {
  return ['apps', '/apps/{appId}/productcategory/{id}', params, params2] as const
}

export function getAppsAppIdProductcategoryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productcategory']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdProductcategoryIdQueryKey>
  >({
    queryKey: getAppsAppIdProductcategoryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .productcategory(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdProductcategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['productcategory']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdProductcategoryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdProductcategoryIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdProductcategoryIdMutationKey() {
  return ['apps', '/apps/{appId}/productcategory/{id}', 'POST'] as const
}

export function getPostAppsAppIdProductcategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productcategory']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductcategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).productcategory(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProductcategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['productcategory']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']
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
    const mutationDefaults = getPostAppsAppIdProductcategoryIdMutationOptions<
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

export function getDeleteAppsAppIdProductcategoryIdMutationKey() {
  return ['apps', '/apps/{appId}/productcategory/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdProductcategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productcategory']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdProductcategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .productcategory(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdProductcategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['productcategory']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdProductcategoryIdMutationOptions<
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

export function getAppsAppIdProductsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/products', params, keyArgs] as const
}

export function getAppsAppIdProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['products']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['products']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdProductsQueryKey>
  >({
    queryKey: getAppsAppIdProductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['products']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdProductsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['products']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdProductsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostAppsAppIdProductsMutationKey() {
  return ['apps', '/apps/{appId}/products', 'POST'] as const
}

export function getPostAppsAppIdProductsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['products']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['products']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['products']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['products']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['products']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdProductsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdProductsBatchMutationKey() {
  return ['apps', '/apps/{appId}/products/batch', 'POST'] as const
}

export function getPostAppsAppIdProductsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['products']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['products']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['products']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).products.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProductsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['products']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['products']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['products']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdProductsBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdProductsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['products']>[0],
) {
  return ['apps', '/apps/{appId}/products/{id}', params, params2] as const
}

export function getAppsAppIdProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['products']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdProductsIdQueryKey>
  >({
    queryKey: getAppsAppIdProductsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .products(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['products']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdProductsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdProductsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdProductsIdMutationKey() {
  return ['apps', '/apps/{appId}/products/{id}', 'POST'] as const
}

export function getPostAppsAppIdProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).products(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['products']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdProductsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdProductsIdMutationKey() {
  return ['apps', '/apps/{appId}/products/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).products(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['products']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['products']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdProductsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdProductsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/products/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdProductsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).products(params2).attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProductsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['products']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']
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
    const mutationDefaults = getPostAppsAppIdProductsIdAttachMutationOptions<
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

export function getDeleteAppsAppIdProductsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/products/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdProductsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['products']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdProductsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .products(params2)
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdProductsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['products']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdProductsIdAttachMutationOptions<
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

export function getAppsAppIdProductstocksQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['productstocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/productstocks', params, keyArgs] as const
}

export function getAppsAppIdProductstocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['productstocks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdProductstocksQueryKey>
  >({
    queryKey: getAppsAppIdProductstocksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .productstocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdProductstocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdProductstocksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['productstocks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdProductstocksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdProductstocksMutationKey() {
  return ['apps', '/apps/{appId}/productstocks', 'POST'] as const
}

export function getPostAppsAppIdProductstocksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['productstocks']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['productstocks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductstocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).productstocks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProductstocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['productstocks']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['productstocks']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdProductstocksMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdProductstocksIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
) {
  return ['apps', '/apps/{appId}/productstocks/{id}', params, params2] as const
}

export function getAppsAppIdProductstocksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdProductstocksIdQueryKey>
  >({
    queryKey: getAppsAppIdProductstocksIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .productstocks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdProductstocksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdProductstocksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdProductstocksIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdProductstocksIdMutationKey() {
  return ['apps', '/apps/{appId}/productstocks/{id}', 'POST'] as const
}

export function getPostAppsAppIdProductstocksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductstocksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).productstocks(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProductstocksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']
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
    const mutationDefaults = getPostAppsAppIdProductstocksIdMutationOptions<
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

export function getDeleteAppsAppIdProductstocksIdMutationKey() {
  return ['apps', '/apps/{appId}/productstocks/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdProductstocksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdProductstocksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).productstocks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdProductstocksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdProductstocksIdMutationOptions<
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

export function getPostAppsAppIdProductstocksIdDestructMutationKey() {
  return ['apps', '/apps/{appId}/productstocks/{id}/destruct', 'POST'] as const
}

export function getPostAppsAppIdProductstocksIdDestructMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductstocksIdDestructMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .productstocks(params2)
        .destruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProductstocksIdDestruct<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']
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
    const mutationDefaults = getPostAppsAppIdProductstocksIdDestructMutationOptions<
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

export function getPostAppsAppIdProductstocksIdRentalBackMutationKey() {
  return ['apps', '/apps/{appId}/productstocks/{id}/rental/back', 'POST'] as const
}

export function getPostAppsAppIdProductstocksIdRentalBackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductstocksIdRentalBackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .productstocks(params2)
        .rental.back.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProductstocksIdRentalBack<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps>['productstocks']
                >['rental']['back']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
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
    const mutationDefaults = getPostAppsAppIdProductstocksIdRentalBackMutationOptions<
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

export function getPostAppsAppIdProductstocksIdRentalExitMutationKey() {
  return ['apps', '/apps/{appId}/productstocks/{id}/rental/exit', 'POST'] as const
}

export function getPostAppsAppIdProductstocksIdRentalExitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductstocksIdRentalExitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .productstocks(params2)
        .rental.exit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdProductstocksIdRentalExit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['productstocks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps>['productstocks']
                >['rental']['exit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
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
    const mutationDefaults = getPostAppsAppIdProductstocksIdRentalExitMutationOptions<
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

export function getAppsAppIdPurchasesQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['purchases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/purchases', params, keyArgs] as const
}

export function getAppsAppIdPurchasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['purchases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPurchasesQueryKey>
  >({
    queryKey: getAppsAppIdPurchasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .purchases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPurchases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPurchasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['purchases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdPurchasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdPurchasesMutationKey() {
  return ['apps', '/apps/{appId}/purchases', 'POST'] as const
}

export function getPostAppsAppIdPurchasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['purchases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['purchases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).purchases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdPurchases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['purchases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['purchases']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdPurchasesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdPurchasesBatchMutationKey() {
  return ['apps', '/apps/{appId}/purchases/batch', 'POST'] as const
}

export function getPostAppsAppIdPurchasesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).purchases.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdPurchasesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdPurchasesBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdPurchasesBatchMutationKey() {
  return ['apps', '/apps/{appId}/purchases/batch', 'DELETE'] as const
}

export function getDeleteAppsAppIdPurchasesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPurchasesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).purchases.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdPurchasesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['delete']>[0]
            options: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdPurchasesBatchMutationOptions<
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

export function getAppsAppIdPurchasesDownloadQueryKey(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['purchases']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/purchases/download', params, keyArgs] as const
}

export function getAppsAppIdPurchasesDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['purchases']['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPurchasesDownloadQueryKey>
  >({
    queryKey: getAppsAppIdPurchasesDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .purchases.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPurchasesDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPurchasesDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['purchases']['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdPurchasesDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdPurchasesStatisticsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['purchases']['statistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/purchases/statistics', params, keyArgs] as const
}

export function getAppsAppIdPurchasesStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['purchases']['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPurchasesStatisticsQueryKey>
  >({
    queryKey: getAppsAppIdPurchasesStatisticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .purchases.statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPurchasesStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPurchasesStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['purchases']['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdPurchasesStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdPurchasesIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return ['apps', '/apps/{appId}/purchases/{id}', params, params2] as const
}

export function getAppsAppIdPurchasesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPurchasesIdQueryKey>
  >({
    queryKey: getAppsAppIdPurchasesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .purchases(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPurchasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPurchasesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdPurchasesIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdPurchasesIdMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}', 'POST'] as const
}

export function getPostAppsAppIdPurchasesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).purchases(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdPurchasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdPurchasesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdPurchasesIdMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdPurchasesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPurchasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).purchases(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdPurchasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdPurchasesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdPurchasesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdPurchasesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .purchases(params2)
        .attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdPurchasesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']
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
    const mutationDefaults = getPostAppsAppIdPurchasesIdAttachMutationOptions<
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

export function getDeleteAppsAppIdPurchasesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdPurchasesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPurchasesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .purchases(params2)
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdPurchasesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdPurchasesIdAttachMutationOptions<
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

export function getAppsAppIdPurchasesIdOriginalQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return ['apps', '/apps/{appId}/purchases/{id}/original', params, params2] as const
}

export function getAppsAppIdPurchasesIdOriginalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPurchasesIdOriginalQueryKey>
  >({
    queryKey: getAppsAppIdPurchasesIdOriginalQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .purchases(params2)
        .original.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPurchasesIdOriginal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPurchasesIdOriginalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdPurchasesIdOriginalQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdPurchasesIdPreviewJpgQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return ['apps', '/apps/{appId}/purchases/{id}/preview.jpg', params, params2] as const
}

export function getAppsAppIdPurchasesIdPreviewJpgQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPurchasesIdPreviewJpgQueryKey>
  >({
    queryKey: getAppsAppIdPurchasesIdPreviewJpgQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .purchases(params2)
        ['preview.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPurchasesIdPreviewJpg<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPurchasesIdPreviewJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdPurchasesIdPreviewJpgQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdPurchasesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}/tag', 'POST'] as const
}

export function getPostAppsAppIdPurchasesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).purchases(params2).tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdPurchasesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']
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
    const mutationDefaults = getPostAppsAppIdPurchasesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdPurchasesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}/tag', 'DELETE'] as const
}

export function getDeleteAppsAppIdPurchasesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPurchasesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).purchases(params2).tag.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdPurchasesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdPurchasesIdTagMutationOptions<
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

export function getAppsAppIdPurchasesIdThumbnailJpgQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return ['apps', '/apps/{appId}/purchases/{id}/thumbnail.jpg', params, params2] as const
}

export function getAppsAppIdPurchasesIdThumbnailJpgQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdPurchasesIdThumbnailJpgQueryKey>
  >({
    queryKey: getAppsAppIdPurchasesIdThumbnailJpgQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .purchases(params2)
        ['thumbnail.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdPurchasesIdThumbnailJpg<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdPurchasesIdThumbnailJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdPurchasesIdThumbnailJpgQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdPurchasesIdUpdatestatusMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}/updatestatus', 'POST'] as const
}

export function getPostAppsAppIdPurchasesIdUpdatestatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['purchases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesIdUpdatestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .purchases(params2)
        .updatestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdPurchasesIdUpdatestatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['purchases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']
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
    const mutationDefaults = getPostAppsAppIdPurchasesIdUpdatestatusMutationOptions<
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

export function getAppsAppIdQuotesQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/quotes', params, keyArgs] as const
}

export function getAppsAppIdQuotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQuotesQueryKey>
  >({
    queryKey: getAppsAppIdQuotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .quotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdQuotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['quotes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdQuotesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostAppsAppIdQuotesMutationKey() {
  return ['apps', '/apps/{appId}/quotes', 'POST'] as const
}

export function getPostAppsAppIdQuotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['quotes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['quotes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['quotes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['quotes']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdQuotesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdQuotesBatchMutationKey() {
  return ['apps', '/apps/{appId}/quotes/batch', 'POST'] as const
}

export function getPostAppsAppIdQuotesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdQuotesBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdQuotesBatchMutationKey() {
  return ['apps', '/apps/{appId}/quotes/batch', 'DELETE'] as const
}

export function getDeleteAppsAppIdQuotesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdQuotesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdQuotesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['delete']>[0]
            options: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdQuotesBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdQuotesDownloadQueryKey(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['quotes']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/quotes/download', params, keyArgs] as const
}

export function getAppsAppIdQuotesDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['quotes']['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQuotesDownloadQueryKey>
  >({
    queryKey: getAppsAppIdQuotesDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .quotes.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdQuotesDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdQuotesDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['quotes']['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdQuotesDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdQuotesFreshMutationKey() {
  return ['apps', '/apps/{appId}/quotes/fresh', 'POST'] as const
}

export function getPostAppsAppIdQuotesFreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['fresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['fresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['quotes']['fresh']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['quotes']['fresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesFreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes.fresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesFresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['fresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['fresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['quotes']['fresh']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['quotes']['fresh']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdQuotesFreshMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdQuotesInvoiceMutationKey() {
  return ['apps', '/apps/{appId}/quotes/invoice', 'POST'] as const
}

export function getPostAppsAppIdQuotesInvoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['invoice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['invoice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['quotes']['invoice']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['quotes']['invoice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes.invoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesInvoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['invoice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['invoice']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['quotes']['invoice']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['quotes']['invoice']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdQuotesInvoiceMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdQuotesNextnumberQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/quotes/nextnumber', params, keyArgs] as const
}

export function getAppsAppIdQuotesNextnumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQuotesNextnumberQueryKey>
  >({
    queryKey: getAppsAppIdQuotesNextnumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .quotes.nextnumber.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdQuotesNextnumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdQuotesNextnumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdQuotesNextnumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdQuotesStatisticsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['statistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/quotes/statistics', params, keyArgs] as const
}

export function getAppsAppIdQuotesStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQuotesStatisticsQueryKey>
  >({
    queryKey: getAppsAppIdQuotesStatisticsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .quotes.statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdQuotesStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['statistics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdQuotesStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['quotes']['statistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdQuotesStatisticsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdQuotesIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return ['apps', '/apps/{appId}/quotes/{id}', params, params2] as const
}

export function getAppsAppIdQuotesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQuotesIdQueryKey>
  >({
    queryKey: getAppsAppIdQuotesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .quotes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdQuotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdQuotesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdQuotesIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdQuotesIdMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdQuotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdQuotesIdMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdQuotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdQuotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdQuotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdQuotesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes(params2).attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']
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
    const mutationDefaults = getPostAppsAppIdQuotesIdAttachMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdQuotesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdQuotesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdQuotesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes(params2).attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdQuotesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdQuotesIdAttachMutationOptions<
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

export function getPostAppsAppIdQuotesIdDownpaymentMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/downpayment', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdDownpaymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdDownpaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .quotes(params2)
        .downpayment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesIdDownpayment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']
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
    const mutationDefaults = getPostAppsAppIdQuotesIdDownpaymentMutationOptions<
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

export function getPostAppsAppIdQuotesIdDuplicateMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/duplicate', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .quotes(params2)
        .duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesIdDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']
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
    const mutationDefaults = getPostAppsAppIdQuotesIdDuplicateMutationOptions<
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

export function getPostAppsAppIdQuotesIdFinalizeMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/finalize', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdFinalizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes(params2).finalize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesIdFinalize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']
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
    const mutationDefaults = getPostAppsAppIdQuotesIdFinalizeMutationOptions<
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

export function getPostAppsAppIdQuotesIdInvoiceMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/invoice', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdInvoiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes(params2).invoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesIdInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']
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
    const mutationDefaults = getPostAppsAppIdQuotesIdInvoiceMutationOptions<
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

export function getAppsAppIdQuotesIdPdfQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/quotes/{id}/pdf', params, params2, keyArgs] as const
}

export function getAppsAppIdQuotesIdPdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQuotesIdPdfQueryKey>
  >({
    queryKey: getAppsAppIdQuotesIdPdfQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .quotes(params2)
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdQuotesIdPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdQuotesIdPdfQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdQuotesIdPdfQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdQuotesIdPreviewJpgQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/quotes/{id}/preview.jpg', params, params2, keyArgs] as const
}

export function getAppsAppIdQuotesIdPreviewJpgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQuotesIdPreviewJpgQueryKey>
  >({
    queryKey: getAppsAppIdQuotesIdPreviewJpgQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .quotes(params2)
        ['preview.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdQuotesIdPreviewJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdQuotesIdPreviewJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdQuotesIdPreviewJpgQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdQuotesIdSituationInvoiceMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/situation_invoice', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdSituationInvoiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdSituationInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .quotes(params2)
        .situation_invoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesIdSituationInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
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
    const mutationDefaults = getPostAppsAppIdQuotesIdSituationInvoiceMutationOptions<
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

export function getPostAppsAppIdQuotesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/tag', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes(params2).tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']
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
    const mutationDefaults = getPostAppsAppIdQuotesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdQuotesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/tag', 'DELETE'] as const
}

export function getDeleteAppsAppIdQuotesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdQuotesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).quotes(params2).tag.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdQuotesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdQuotesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdQuotesIdUpdatestatusMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/updatestatus', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdUpdatestatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdUpdatestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .quotes(params2)
        .updatestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdQuotesIdUpdatestatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']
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
    const mutationDefaults = getPostAppsAppIdQuotesIdUpdatestatusMutationOptions<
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

export function getAppsAppIdQuotesIdYousignPreviewJpgQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/quotes/{id}/yousign/preview.jpg',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAppsAppIdQuotesIdYousignPreviewJpgQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdQuotesIdYousignPreviewJpgQueryKey>
  >({
    queryKey: getAppsAppIdQuotesIdYousignPreviewJpgQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .quotes(params2)
        .yousign['preview.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdQuotesIdYousignPreviewJpg<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['quotes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps>['quotes']
                >['yousign']['preview.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdQuotesIdYousignPreviewJpgQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdQuotesIdYousignPreviewJpgQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdReconcileMutationKey() {
  return ['apps', '/apps/{appId}/reconcile', 'POST'] as const
}

export function getPostAppsAppIdReconcileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['reconcile']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['reconcile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdReconcileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).reconcile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdReconcile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['reconcile']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['reconcile']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdReconcileMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdReconcileMutationKey() {
  return ['apps', '/apps/{appId}/reconcile', 'DELETE'] as const
}

export function getDeleteAppsAppIdReconcileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['reconcile']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['reconcile']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdReconcileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).reconcile.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdReconcile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['reconcile']['delete']>[0]
            options: Parameters<ReturnType<typeof client.apps>['reconcile']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdReconcileMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdReconcileBatchMutationKey() {
  return ['apps', '/apps/{appId}/reconcile/batch', 'POST'] as const
}

export function getPostAppsAppIdReconcileBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['reconcile']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['reconcile']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdReconcileBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).reconcile.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdReconcileBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['reconcile']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['reconcile']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdReconcileBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdRecurringinvoicesQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/recurringinvoices', params, keyArgs] as const
}

export function getAppsAppIdRecurringinvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdRecurringinvoicesQueryKey>
  >({
    queryKey: getAppsAppIdRecurringinvoicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .recurringinvoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdRecurringinvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdRecurringinvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdRecurringinvoicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdRecurringinvoicesMutationKey() {
  return ['apps', '/apps/{appId}/recurringinvoices', 'POST'] as const
}

export function getPostAppsAppIdRecurringinvoicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRecurringinvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).recurringinvoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdRecurringinvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdRecurringinvoicesMutationOptions<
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

export function getPostAppsAppIdRecurringinvoicesBatchMutationKey() {
  return ['apps', '/apps/{appId}/recurringinvoices/batch', 'POST'] as const
}

export function getPostAppsAppIdRecurringinvoicesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRecurringinvoicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).recurringinvoices.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdRecurringinvoicesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']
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
    const mutationDefaults = getPostAppsAppIdRecurringinvoicesBatchMutationOptions<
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

export function getDeleteAppsAppIdRecurringinvoicesBatchMutationKey() {
  return ['apps', '/apps/{appId}/recurringinvoices/batch', 'DELETE'] as const
}

export function getDeleteAppsAppIdRecurringinvoicesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdRecurringinvoicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .recurringinvoices.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdRecurringinvoicesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdRecurringinvoicesBatchMutationOptions<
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

export function getAppsAppIdRecurringinvoicesPeriodsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/recurringinvoices/periods', params, keyArgs] as const
}

export function getAppsAppIdRecurringinvoicesPeriodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdRecurringinvoicesPeriodsQueryKey>
  >({
    queryKey: getAppsAppIdRecurringinvoicesPeriodsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .recurringinvoices.periods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdRecurringinvoicesPeriods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdRecurringinvoicesPeriodsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdRecurringinvoicesPeriodsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdRecurringinvoicesIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0],
) {
  return ['apps', '/apps/{appId}/recurringinvoices/{id}', params, params2] as const
}

export function getAppsAppIdRecurringinvoicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdRecurringinvoicesIdQueryKey>
  >({
    queryKey: getAppsAppIdRecurringinvoicesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .recurringinvoices(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdRecurringinvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdRecurringinvoicesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdRecurringinvoicesIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdRecurringinvoicesIdMutationKey() {
  return ['apps', '/apps/{appId}/recurringinvoices/{id}', 'POST'] as const
}

export function getPostAppsAppIdRecurringinvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRecurringinvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .recurringinvoices(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdRecurringinvoicesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']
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
    const mutationDefaults = getPostAppsAppIdRecurringinvoicesIdMutationOptions<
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

export function getDeleteAppsAppIdRecurringinvoicesIdMutationKey() {
  return ['apps', '/apps/{appId}/recurringinvoices/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdRecurringinvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdRecurringinvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .recurringinvoices(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdRecurringinvoicesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdRecurringinvoicesIdMutationOptions<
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

export function getAppsAppIdRecurringinvoicesIdPlanQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/recurringinvoices/{id}/plan', params, params2, keyArgs] as const
}

export function getAppsAppIdRecurringinvoicesIdPlanQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdRecurringinvoicesIdPlanQueryKey>
  >({
    queryKey: getAppsAppIdRecurringinvoicesIdPlanQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .recurringinvoices(params2)
        .plan.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdRecurringinvoicesIdPlan<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdRecurringinvoicesIdPlanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdRecurringinvoicesIdPlanQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdRelationshipsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['relationships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/relationships', params, keyArgs] as const
}

export function getAppsAppIdRelationshipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['relationships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['relationships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['relationships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['relationships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdRelationshipsQueryKey>
  >({
    queryKey: getAppsAppIdRelationshipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .relationships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdRelationships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['relationships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['relationships']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['relationships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdRelationshipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['relationships']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdRelationshipsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdRelationshipsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['relationships']>[0],
) {
  return ['apps', '/apps/{appId}/relationships/{id}', params, params2] as const
}

export function getAppsAppIdRelationshipsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['relationships']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdRelationshipsIdQueryKey>
  >({
    queryKey: getAppsAppIdRelationshipsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .relationships(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdRelationshipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['relationships']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdRelationshipsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdRelationshipsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdRelationshipsIdMutationKey() {
  return ['apps', '/apps/{appId}/relationships/{id}', 'POST'] as const
}

export function getPostAppsAppIdRelationshipsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['relationships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRelationshipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).relationships(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdRelationshipsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['relationships']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['post']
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
    const mutationDefaults = getPostAppsAppIdRelationshipsIdMutationOptions<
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

export function getPostAppsAppIdRelationshipsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/relationships/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdRelationshipsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['relationships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRelationshipsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .relationships(params2)
        .attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdRelationshipsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['relationships']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']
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
    const mutationDefaults = getPostAppsAppIdRelationshipsIdAttachMutationOptions<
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

export function getDeleteAppsAppIdRelationshipsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/relationships/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdRelationshipsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['relationships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdRelationshipsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .relationships(params2)
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdRelationshipsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['relationships']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdRelationshipsIdAttachMutationOptions<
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

export function getPostAppsAppIdResetMutationKey() {
  return ['apps', '/apps/{appId}/reset', 'POST'] as const
}

export function getPostAppsAppIdResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['reset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdReset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['reset']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['reset']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['reset']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdResetMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdRulesIndexQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/rules/', params, keyArgs] as const
}

export function getAppsAppIdRulesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdRulesIndexQueryKey>
  >({
    queryKey: getAppsAppIdRulesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdRulesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdRulesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['rules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdRulesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdRulesIndexMutationKey() {
  return ['apps', '/apps/{appId}/rules/', 'POST'] as const
}

export function getPostAppsAppIdRulesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['rules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRulesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdRulesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['rules']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['rules']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdRulesIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdRulesExecuteOnMutationKey() {
  return ['apps', '/apps/{appId}/rules/execute_on', 'POST'] as const
}

export function getPostAppsAppIdRulesExecuteOnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['execute_on']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['execute_on']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['rules']['execute_on']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['rules']['execute_on']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRulesExecuteOnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).rules.execute_on.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdRulesExecuteOn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['execute_on']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['execute_on']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['rules']['execute_on']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['rules']['execute_on']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdRulesExecuteOnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdRulesIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['rules']>[0],
) {
  return ['apps', '/apps/{appId}/rules/{id}', params, params2] as const
}

export function getAppsAppIdRulesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['rules']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdRulesIdQueryKey>
  >({
    queryKey: getAppsAppIdRulesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .rules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['rules']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdRulesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdRulesIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdRulesIdMutationKey() {
  return ['apps', '/apps/{appId}/rules/{id}', 'POST'] as const
}

export function getPostAppsAppIdRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).rules(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['rules']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdRulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdRulesIdMutationKey() {
  return ['apps', '/apps/{appId}/rules/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).rules(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['rules']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppsAppIdRulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdSalesdocumentmodelsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/salesdocumentmodels', params, keyArgs] as const
}

export function getAppsAppIdSalesdocumentmodelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSalesdocumentmodelsQueryKey>
  >({
    queryKey: getAppsAppIdSalesdocumentmodelsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .salesdocumentmodels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSalesdocumentmodels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSalesdocumentmodelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdSalesdocumentmodelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdSalesdocumentmodelsMutationKey() {
  return ['apps', '/apps/{appId}/salesdocumentmodels', 'POST'] as const
}

export function getPostAppsAppIdSalesdocumentmodelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSalesdocumentmodelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).salesdocumentmodels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSalesdocumentmodels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdSalesdocumentmodelsMutationOptions<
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

export function getAppsAppIdSalesdocumentmodelsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0],
) {
  return ['apps', '/apps/{appId}/salesdocumentmodels/{id}', params, params2] as const
}

export function getAppsAppIdSalesdocumentmodelsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSalesdocumentmodelsIdQueryKey>
  >({
    queryKey: getAppsAppIdSalesdocumentmodelsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .salesdocumentmodels(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSalesdocumentmodelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSalesdocumentmodelsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdSalesdocumentmodelsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdSalesdocumentmodelsIdMutationKey() {
  return ['apps', '/apps/{appId}/salesdocumentmodels/{id}', 'POST'] as const
}

export function getPostAppsAppIdSalesdocumentmodelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSalesdocumentmodelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .salesdocumentmodels(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSalesdocumentmodelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']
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
    const mutationDefaults = getPostAppsAppIdSalesdocumentmodelsIdMutationOptions<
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

export function getDeleteAppsAppIdSalesdocumentmodelsIdMutationKey() {
  return ['apps', '/apps/{appId}/salesdocumentmodels/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdSalesdocumentmodelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdSalesdocumentmodelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .salesdocumentmodels(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdSalesdocumentmodelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdSalesdocumentmodelsIdMutationOptions<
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

export function getAppsAppIdSepamandatesIndexQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['sepamandates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/sepamandates/', params, keyArgs] as const
}

export function getAppsAppIdSepamandatesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['sepamandates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSepamandatesIndexQueryKey>
  >({
    queryKey: getAppsAppIdSepamandatesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .sepamandates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSepamandatesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSepamandatesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['sepamandates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdSepamandatesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdSepamandatesIndexMutationKey() {
  return ['apps', '/apps/{appId}/sepamandates/', 'POST'] as const
}

export function getPostAppsAppIdSepamandatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['sepamandates']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['sepamandates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSepamandatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).sepamandates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSepamandatesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['sepamandates']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['sepamandates']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdSepamandatesIndexMutationOptions<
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

export function getAppsAppIdSepamandatesCredittransferQueryKey(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/sepamandates/credittransfer', params, keyArgs] as const
}

export function getAppsAppIdSepamandatesCredittransferQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSepamandatesCredittransferQueryKey>
  >({
    queryKey: getAppsAppIdSepamandatesCredittransferQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .sepamandates.credittransfer.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSepamandatesCredittransfer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSepamandatesCredittransferQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdSepamandatesCredittransferQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdSepamandatesCredittransferMutationKey() {
  return ['apps', '/apps/{appId}/sepamandates/credittransfer', 'POST'] as const
}

export function getPostAppsAppIdSepamandatesCredittransferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSepamandatesCredittransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .sepamandates.credittransfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSepamandatesCredittransfer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']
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
    const mutationDefaults = getPostAppsAppIdSepamandatesCredittransferMutationOptions<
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

export function getAppsAppIdSepamandatesDirectdebitQueryKey(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/sepamandates/directdebit', params, keyArgs] as const
}

export function getAppsAppIdSepamandatesDirectdebitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSepamandatesDirectdebitQueryKey>
  >({
    queryKey: getAppsAppIdSepamandatesDirectdebitQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .sepamandates.directdebit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSepamandatesDirectdebit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSepamandatesDirectdebitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdSepamandatesDirectdebitQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdSepamandatesDirectdebitMutationKey() {
  return ['apps', '/apps/{appId}/sepamandates/directdebit', 'POST'] as const
}

export function getPostAppsAppIdSepamandatesDirectdebitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSepamandatesDirectdebitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).sepamandates.directdebit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSepamandatesDirectdebit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']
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
    const mutationDefaults = getPostAppsAppIdSepamandatesDirectdebitMutationOptions<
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

export function getAppsAppIdSepamandatesIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['sepamandates']>[0],
) {
  return ['apps', '/apps/{appId}/sepamandates/{id}', params, params2] as const
}

export function getAppsAppIdSepamandatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['sepamandates']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSepamandatesIdQueryKey>
  >({
    queryKey: getAppsAppIdSepamandatesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .sepamandates(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSepamandatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['sepamandates']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSepamandatesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdSepamandatesIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdSepamandatesIdMutationKey() {
  return ['apps', '/apps/{appId}/sepamandates/{id}', 'POST'] as const
}

export function getPostAppsAppIdSepamandatesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['sepamandates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSepamandatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).sepamandates(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSepamandatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['sepamandates']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']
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
    const mutationDefaults = getPostAppsAppIdSepamandatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdSepamandatesIdMutationKey() {
  return ['apps', '/apps/{appId}/sepamandates/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdSepamandatesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['sepamandates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdSepamandatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).sepamandates(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdSepamandatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['sepamandates']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdSepamandatesIdMutationOptions<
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

export function getAppsAppIdServicesStripeWebhookQueryKey(
  params: Parameters<typeof client.apps>[0],
) {
  return ['apps', '/apps/{appId}/services/stripe/webhook', params] as const
}

export function getAppsAppIdServicesStripeWebhookQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdServicesStripeWebhookQueryKey>
  >({
    queryKey: getAppsAppIdServicesStripeWebhookQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .services.stripe.webhook.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdServicesStripeWebhook<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdServicesStripeWebhookQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdServicesStripeWebhookQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdServicesStripeWebhookMutationKey() {
  return ['apps', '/apps/{appId}/services/stripe/webhook', 'POST'] as const
}

export function getPostAppsAppIdServicesStripeWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdServicesStripeWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).services.stripe.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdServicesStripeWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']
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
    const mutationDefaults = getPostAppsAppIdServicesStripeWebhookMutationOptions<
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

export function getPostAppsAppIdServicesYousignWebhookMutationKey() {
  return ['apps', '/apps/{appId}/services/yousign/webhook', 'POST'] as const
}

export function getPostAppsAppIdServicesYousignWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdServicesYousignWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).services.yousign.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdServicesYousignWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']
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
    const mutationDefaults = getPostAppsAppIdServicesYousignWebhookMutationOptions<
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

export function getAppsAppIdSettingsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/settings', params, keyArgs] as const
}

export function getAppsAppIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSettingsQueryKey>
  >({
    queryKey: getAppsAppIdSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['settings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdSettingsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostAppsAppIdSettingsMutationKey() {
  return ['apps', '/apps/{appId}/settings', 'POST'] as const
}

export function getPostAppsAppIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['settings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['settings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['settings']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdSettingsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdSignatureMutationKey() {
  return ['apps', '/apps/{appId}/signature', 'POST'] as const
}

export function getPostAppsAppIdSignatureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['signature']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['signature']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['signature']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['signature']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSignatureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).signature.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSignature<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['signature']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['signature']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['signature']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['signature']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdSignatureMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdStatisticsChartsTypeQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['statistics']['charts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/statistics/charts/{type}', params, params2, keyArgs] as const
}

export function getAppsAppIdStatisticsChartsTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['statistics']['charts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdStatisticsChartsTypeQueryKey>
  >({
    queryKey: getAppsAppIdStatisticsChartsTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .statistics.charts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdStatisticsChartsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['statistics']['charts']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdStatisticsChartsTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdStatisticsChartsTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdStatisticsTimetablePurchasesQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<
    ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/statistics/timetable/purchases', params, keyArgs] as const
}

export function getAppsAppIdStatisticsTimetablePurchasesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<
    ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdStatisticsTimetablePurchasesQueryKey>
  >({
    queryKey: getAppsAppIdStatisticsTimetablePurchasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .statistics.timetable.purchases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdStatisticsTimetablePurchases<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdStatisticsTimetablePurchasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdStatisticsTimetablePurchasesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdStatisticsTimetableSalesQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<
    ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/statistics/timetable/sales', params, keyArgs] as const
}

export function getAppsAppIdStatisticsTimetableSalesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<
    ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdStatisticsTimetableSalesQueryKey>
  >({
    queryKey: getAppsAppIdStatisticsTimetableSalesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .statistics.timetable.sales.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdStatisticsTimetableSales<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdStatisticsTimetableSalesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdStatisticsTimetableSalesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdStatisticsVatQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['statistics']['vat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/statistics/vat', params, keyArgs] as const
}

export function getAppsAppIdStatisticsVatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['vat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['vat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['statistics']['vat']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['vat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdStatisticsVatQueryKey>
  >({
    queryKey: getAppsAppIdStatisticsVatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .statistics.vat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdStatisticsVat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['vat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['vat']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['vat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdStatisticsVatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['statistics']['vat']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdStatisticsVatQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdSubscriptionAnchordateMutationKey() {
  return ['apps', '/apps/{appId}/subscription/anchordate', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionAnchordateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionAnchordateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).subscription.anchordate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSubscriptionAnchordate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['subscription']['anchordate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['subscription']['anchordate']['post']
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
    const mutationDefaults = getPostAppsAppIdSubscriptionAnchordateMutationOptions<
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

export function getAppsAppIdSubscriptionCheckoutAddSourceQueryKey(
  params: Parameters<typeof client.apps>[0],
) {
  return ['apps', '/apps/{appId}/subscription/checkout_add_source', params] as const
}

export function getAppsAppIdSubscriptionCheckoutAddSourceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<
    ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSubscriptionCheckoutAddSourceQueryKey>
  >({
    queryKey: getAppsAppIdSubscriptionCheckoutAddSourceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .subscription.checkout_add_source.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSubscriptionCheckoutAddSource<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSubscriptionCheckoutAddSourceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdSubscriptionCheckoutAddSourceQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdSubscriptionCouponMutationKey() {
  return ['apps', '/apps/{appId}/subscription/coupon', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionCouponMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['coupon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['coupon']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['coupon']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['subscription']['coupon']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionCouponMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).subscription.coupon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSubscriptionCoupon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['coupon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['coupon']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['subscription']['coupon']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['subscription']['coupon']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdSubscriptionCouponMutationOptions<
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

export function getPostAppsAppIdSubscriptionExtendTrialMutationKey() {
  return ['apps', '/apps/{appId}/subscription/extend_trial', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionExtendTrialMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['extend_trial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['extend_trial']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['extend_trial']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apps>['subscription']['extend_trial']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionExtendTrialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .subscription.extend_trial.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSubscriptionExtendTrial<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['extend_trial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['subscription']['extend_trial']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['subscription']['extend_trial']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['subscription']['extend_trial']['post']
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
    const mutationDefaults = getPostAppsAppIdSubscriptionExtendTrialMutationOptions<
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

export function getPostAppsAppIdSubscriptionExtraStripePlanMutationKey() {
  return ['apps', '/apps/{appId}/subscription/extra/{stripe_plan}', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionExtraStripePlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['subscription']['extra']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionExtraStripePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .subscription.extra(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSubscriptionExtraStripePlan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['subscription']['extra']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']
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
    const mutationDefaults = getPostAppsAppIdSubscriptionExtraStripePlanMutationOptions<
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

export function getPostAppsAppIdSubscriptionPayAllMutationKey() {
  return ['apps', '/apps/{appId}/subscription/pay_all', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionPayAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionPayAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).subscription.pay_all.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSubscriptionPayAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['subscription']['pay_all']['post']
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
    const mutationDefaults = getPostAppsAppIdSubscriptionPayAllMutationOptions<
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

export function getAppsAppIdSubscriptionPlanQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/subscription/plan', params] as const
}

export function getAppsAppIdSubscriptionPlanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['subscription']['plan']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSubscriptionPlanQueryKey>
  >({
    queryKey: getAppsAppIdSubscriptionPlanQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .subscription.plan.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSubscriptionPlan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSubscriptionPlanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['subscription']['plan']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdSubscriptionPlanQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteAppsAppIdSubscriptionPlanMutationKey() {
  return ['apps', '/apps/{appId}/subscription/plan', 'DELETE'] as const
}

export function getDeleteAppsAppIdSubscriptionPlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['plan']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['subscription']['plan']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdSubscriptionPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).subscription.plan.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdSubscriptionPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['subscription']['plan']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['subscription']['plan']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdSubscriptionPlanMutationOptions<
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

export function getAppsAppIdSubscriptionPlansQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/subscription/plans', params] as const
}

export function getAppsAppIdSubscriptionPlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['subscription']['plans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSubscriptionPlansQueryKey>
  >({
    queryKey: getAppsAppIdSubscriptionPlansQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .subscription.plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSubscriptionPlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSubscriptionPlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['subscription']['plans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdSubscriptionPlansQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdSubscriptionPlansStripePlanQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/subscription/plans/{stripe_plan}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAppsAppIdSubscriptionPlansStripePlanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSubscriptionPlansStripePlanQueryKey>
  >({
    queryKey: getAppsAppIdSubscriptionPlansStripePlanQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .subscription.plans(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSubscriptionPlansStripePlan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSubscriptionPlansStripePlanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdSubscriptionPlansStripePlanQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdSubscriptionPlansStripePlanMutationKey() {
  return ['apps', '/apps/{appId}/subscription/plans/{stripe_plan}', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionPlansStripePlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionPlansStripePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .subscription.plans(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSubscriptionPlansStripePlan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']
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
    const mutationDefaults = getPostAppsAppIdSubscriptionPlansStripePlanMutationOptions<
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

export function getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/subscription/plans/{stripe_plan}/checkout',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryKey>
  >({
    queryKey: getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .subscription.plans(params2)
        .checkout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdSubscriptionPlansStripePlanCheckout<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps>['subscription']['plans']
                >['checkout']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdSubscriptionSourceMutationKey() {
  return ['apps', '/apps/{appId}/subscription/source', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionSourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['source']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['subscription']['source']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).subscription.source.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSubscriptionSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['subscription']['source']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['subscription']['source']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdSubscriptionSourceMutationOptions<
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

export function getDeleteAppsAppIdSubscriptionSourceMutationKey() {
  return ['apps', '/apps/{appId}/subscription/source', 'DELETE'] as const
}

export function getDeleteAppsAppIdSubscriptionSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['source']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['source']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['subscription']['source']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdSubscriptionSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).subscription.source.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdSubscriptionSource<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['source']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['subscription']['source']['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.apps>['subscription']['source']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdSubscriptionSourceMutationOptions<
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

export function getPostAppsAppIdSubscriptionSourceDefaultMutationKey() {
  return ['apps', '/apps/{appId}/subscription/source/default', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionSourceDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['source']['default']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apps>['subscription']['source']['default']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.apps>['subscription']['source']['default']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.apps>['subscription']['source']['default']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionSourceDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .subscription.source.default.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdSubscriptionSourceDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['source']['default']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apps>['subscription']['source']['default']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['subscription']['source']['default']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.apps>['subscription']['source']['default']['post']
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
    const mutationDefaults = getPostAppsAppIdSubscriptionSourceDefaultMutationOptions<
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

export function getAppsAppIdTagsQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/tags', params, keyArgs] as const
}

export function getAppsAppIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdTagsQueryKey>
  >({
    queryKey: getAppsAppIdTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppIdTagsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAppsAppIdTemplatesQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/templates', params] as const
}

export function getAppsAppIdTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdTemplatesQueryKey>
  >({
    queryKey: getAppsAppIdTemplatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['templates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdTemplatesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdTemplatesMutationKey() {
  return ['apps', '/apps/{appId}/templates', 'POST'] as const
}

export function getPostAppsAppIdTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['templates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['templates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['templates']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdTemplatesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsAppIdTemplatesBatchMutationKey() {
  return ['apps', '/apps/{appId}/templates/batch', 'POST'] as const
}

export function getPostAppsAppIdTemplatesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['templates']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['templates']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTemplatesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).templates.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdTemplatesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['templates']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['templates']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdTemplatesBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdTemplatesDefaultQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{appId}/templates/default', params] as const
}

export function getAppsAppIdTemplatesDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['default']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['default']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['templates']['default']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['default']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdTemplatesDefaultQueryKey>
  >({
    queryKey: getAppsAppIdTemplatesDefaultQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .templates.default.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdTemplatesDefault<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['default']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['default']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['default']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdTemplatesDefaultQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['templates']['default']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdTemplatesDefaultQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppIdTemplatesIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['templates']>[0],
) {
  return ['apps', '/apps/{appId}/templates/{id}', params, params2] as const
}

export function getAppsAppIdTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['templates']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdTemplatesIdQueryKey>
  >({
    queryKey: getAppsAppIdTemplatesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .templates(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['templates']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdTemplatesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdTemplatesIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdTemplatesIdMutationKey() {
  return ['apps', '/apps/{appId}/templates/{id}', 'POST'] as const
}

export function getPostAppsAppIdTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['templates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).templates(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['templates']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdTemplatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdTransactionsIndexQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/transactions/', params, keyArgs] as const
}

export function getAppsAppIdTransactionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdTransactionsIndexQueryKey>
  >({
    queryKey: getAppsAppIdTransactionsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdTransactionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdTransactionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['transactions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdTransactionsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdTransactionsIndexMutationKey() {
  return ['apps', '/apps/{appId}/transactions/', 'POST'] as const
}

export function getPostAppsAppIdTransactionsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['transactions']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['transactions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTransactionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdTransactionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['transactions']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['transactions']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdTransactionsIndexMutationOptions<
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

export function getPostAppsAppIdTransactionsBatchMutationKey() {
  return ['apps', '/apps/{appId}/transactions/batch', 'POST'] as const
}

export function getPostAppsAppIdTransactionsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['transactions']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['transactions']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTransactionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).transactions.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdTransactionsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['transactions']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['transactions']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdTransactionsBatchMutationOptions<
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

export function getAppsAppIdTransactionsIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['transactions']>[0],
) {
  return ['apps', '/apps/{appId}/transactions/{id}', params, params2] as const
}

export function getAppsAppIdTransactionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['transactions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdTransactionsIdQueryKey>
  >({
    queryKey: getAppsAppIdTransactionsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .transactions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['transactions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdTransactionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppIdTransactionsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdTransactionsIdMutationKey() {
  return ['apps', '/apps/{appId}/transactions/{id}', 'POST'] as const
}

export function getPostAppsAppIdTransactionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['transactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTransactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).transactions(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdTransactionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['transactions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['post']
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
    const mutationDefaults = getPostAppsAppIdTransactionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdTransactionsIdMutationKey() {
  return ['apps', '/apps/{appId}/transactions/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdTransactionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['transactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdTransactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).transactions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdTransactionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['transactions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']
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
    const mutationDefaults = getDeleteAppsAppIdTransactionsIdMutationOptions<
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

export function getPostAppsAppIdTransactionsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/transactions/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdTransactionsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['transactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTransactionsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .transactions(params2)
        .attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdTransactionsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['transactions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']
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
    const mutationDefaults = getPostAppsAppIdTransactionsIdAttachMutationOptions<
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

export function getDeleteAppsAppIdTransactionsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/transactions/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdTransactionsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['transactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdTransactionsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .transactions(params2)
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppIdTransactionsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['transactions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']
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
    const mutationDefaults = getDeleteAppsAppIdTransactionsIdAttachMutationOptions<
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

export function getPostAppsAppIdUrssafAuthMutationKey() {
  return ['apps', '/apps/{appId}/urssaf/auth', 'POST'] as const
}

export function getPostAppsAppIdUrssafAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['auth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['auth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['urssaf']['auth']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['urssaf']['auth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdUrssafAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).urssaf.auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdUrssafAuth<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['auth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['auth']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['urssaf']['auth']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['urssaf']['auth']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdUrssafAuthMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdUrssafPaymentQueryKey(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/urssaf/payment', params, keyArgs] as const
}

export function getAppsAppIdUrssafPaymentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdUrssafPaymentQueryKey>
  >({
    queryKey: getAppsAppIdUrssafPaymentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .urssaf.payment.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdUrssafPayment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdUrssafPaymentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdUrssafPaymentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdUrssafPaymentMutationKey() {
  return ['apps', '/apps/{appId}/urssaf/payment', 'POST'] as const
}

export function getPostAppsAppIdUrssafPaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdUrssafPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).urssaf.payment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdUrssafPayment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsAppIdUrssafPaymentMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppIdUrssafPreviewQueryKey(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['urssaf']['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/urssaf/preview', params, keyArgs] as const
}

export function getAppsAppIdUrssafPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['preview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options: Parameters<ReturnType<typeof client.apps>['urssaf']['preview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppIdUrssafPreviewQueryKey>
  >({
    queryKey: getAppsAppIdUrssafPreviewQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .urssaf.preview.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppIdUrssafPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['preview']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppIdUrssafPreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['urssaf']['preview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsAppIdUrssafPreviewQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppIdUrssafRegisterCustomerMutationKey() {
  return ['apps', '/apps/{appId}/urssaf/register_customer', 'POST'] as const
}

export function getPostAppsAppIdUrssafRegisterCustomerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdUrssafRegisterCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).urssaf.register_customer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppIdUrssafRegisterCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['urssaf']['register_customer']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['urssaf']['register_customer']['post']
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
    const mutationDefaults = getPostAppsAppIdUrssafRegisterCustomerMutationOptions<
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

export function getPostChangepasswordMutationKey() {
  return ['changepassword', '/changepassword', 'POST'] as const
}

export function getPostChangepasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.changepassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.changepassword.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.changepassword.post>[0]
      options: Parameters<typeof client.changepassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangepasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changepassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChangepassword<
  TError = Exclude<Awaited<ReturnType<typeof client.changepassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.changepassword.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.changepassword.post>[0]
            options: Parameters<typeof client.changepassword.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChangepasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.login.post>[0]
      options: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.login.post>[0]
            options: Parameters<typeof client.login.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLogoutMutationKey() {
  return ['logout', '/logout', 'POST'] as const
}

export function getPostLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.logout.post>[0]
      options?: Parameters<typeof client.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.logout.post>[0]
            options?: Parameters<typeof client.logout.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMeMutationKey() {
  return ['me', '/me', 'POST'] as const
}

export function getPostMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
    TError,
    { body?: Parameters<typeof client.me.post>[0]; options?: Parameters<typeof client.me.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.me.post>[0]
            options?: Parameters<typeof client.me.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPingQueryKey>
  >({
    queryKey: getPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRefreshQueryKey() {
  return ['refresh', '/refresh'] as const
}

export function getRefreshQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.refresh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.refresh.get>>['error'], null>,
>(options?: Parameters<typeof client.refresh.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.refresh.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRefreshQueryKey>
  >({
    queryKey: getRefreshQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.refresh.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRefresh<
  TData = Extract<Awaited<ReturnType<typeof client.refresh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.refresh.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.refresh.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRefreshQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.refresh.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRefreshQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRegisterMutationKey() {
  return ['register', '/register', 'POST'] as const
}

export function getPostRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.register.post>[0]
      options: Parameters<typeof client.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.register.post>[0]
            options: Parameters<typeof client.register.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendpasswordMutationKey() {
  return ['sendpassword', '/sendpassword', 'POST'] as const
}

export function getPostSendpasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendpassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendpassword.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sendpassword.post>[0]
      options: Parameters<typeof client.sendpassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendpasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendpassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendpassword<
  TError = Exclude<Awaited<ReturnType<typeof client.sendpassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendpassword.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.sendpassword.post>[0]
            options: Parameters<typeof client.sendpassword.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSendpasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostServicesCollectorMutationKey() {
  return ['services', '/services/collector', 'POST'] as const
}

export function getPostServicesCollectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.services.collector.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.services.collector.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.services.collector.post>[0]
      options: Parameters<typeof client.services.collector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesCollectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services.collector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostServicesCollector<
  TError = Exclude<Awaited<ReturnType<typeof client.services.collector.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.services.collector.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.services.collector.post>[0]
            options: Parameters<typeof client.services.collector.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServicesCollectorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getServicesViesSirenQueryKey(params: Parameters<typeof client.services.vies>[0]) {
  return ['services', '/services/vies/{siren}', params] as const
}

export function getServicesViesSirenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services.vies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services.vies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.services.vies>[0],
  options?: Parameters<ReturnType<typeof client.services.vies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services.vies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesViesSirenQueryKey>
  >({
    queryKey: getServicesViesSirenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services
        .vies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServicesViesSiren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services.vies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services.vies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.services.vies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services.vies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicesViesSirenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services.vies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesViesSirenQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
