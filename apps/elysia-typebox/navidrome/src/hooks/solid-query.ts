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

export function getCapabilitiesKey() {
  return ['capabilities'] as const
}

export function getOpenapiJsonKey() {
  return ['openapi.json'] as const
}

export function getOpenapiYamlKey() {
  return ['openapi.yaml'] as const
}

export function getServerKey() {
  return ['server'] as const
}

export function getTracksKey() {
  return ['tracks'] as const
}

export function getServerQueryKey() {
  return ['server', '/server'] as const
}

export function getServerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.get>>['error'], null>,
>(options?: Parameters<typeof client.server.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServerQueryKey>
  >({
    queryKey: getServerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.server.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServer<
  TData = Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServerQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCapabilitiesQueryKey() {
  return ['capabilities', '/capabilities'] as const
}

export function getCapabilitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.capabilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.capabilities.get>>['error'], null>,
>(options?: Parameters<typeof client.capabilities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.capabilities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCapabilitiesQueryKey>
  >({
    queryKey: getCapabilitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCapabilities<
  TData = Extract<Awaited<ReturnType<typeof client.capabilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.capabilities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.capabilities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCapabilitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.capabilities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCapabilitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOpenapiJsonQueryKey() {
  return ['openapi.json', '/openapi.json'] as const
}

export function getOpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['openapi.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiJsonQueryKey>
  >({
    queryKey: getOpenapiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOpenapiJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOpenapiJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAuthGrantsQueryKey(options?: Parameters<typeof client.auth.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/grants', keyArgs] as const
}

export function getAuthGrantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.grants.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.grants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.grants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthGrantsQueryKey>
  >({
    queryKey: getAuthGrantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.grants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthGrants<
  TData = Extract<Awaited<ReturnType<typeof client.auth.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.grants.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.auth.grants.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthGrantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.grants.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthGrantsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTracksQueryKey(options?: Parameters<typeof client.tracks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks', keyArgs] as const
}

export function getTracksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracks.get>>['error'], null>,
>(options?: Parameters<typeof client.tracks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTracksQueryKey>
  >({
    queryKey: getTracksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTracks<
  TData = Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTracksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOpenapiYamlQueryKey() {
  return ['openapi.yaml', '/openapi.yaml'] as const
}

export function getOpenapiYamlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.yaml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.yaml']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['openapi.yaml']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['openapi.yaml']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiYamlQueryKey>
  >({
    queryKey: getOpenapiYamlQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['openapi.yaml'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOpenapiYaml<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.yaml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.yaml']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.yaml']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOpenapiYamlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.yaml']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOpenapiYamlQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAuthGrantsIdMutationKey() {
  return ['auth', '/auth/grants/{id}', 'DELETE'] as const
}

export function getDeleteAuthGrantsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.grants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.grants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.grants>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.grants>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.grants>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthGrantsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.grants(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAuthGrantsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.grants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.grants>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.grants>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.auth.grants>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.auth.grants>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAuthGrantsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTracksIdQueryKey(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks/{id}', params, keyArgs] as const
}

export function getTracksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tracks>[0],
  options?: Parameters<ReturnType<typeof client.tracks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTracksIdQueryKey>
  >({
    queryKey: getTracksIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tracks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTracksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tracks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTracksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTracksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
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

export function getPostAuthLoginMutationKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function getPostAuthLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.login.post>[0]
      options?: Parameters<typeof client.auth.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthSetupMutationKey() {
  return ['auth', '/auth/setup', 'POST'] as const
}

export function getPostAuthSetupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.setup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.setup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.setup.post>[0]
      options?: Parameters<typeof client.auth.setup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthSetupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.setup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthSetup<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.setup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.setup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.setup.post>[0]
            options?: Parameters<typeof client.auth.setup.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthSetupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthPasswordMutationKey() {
  return ['auth', '/auth/password', 'POST'] as const
}

export function getPostAuthPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.password.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.password.post>[0]
      options?: Parameters<typeof client.auth.password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.password.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.password.post>[0]
            options?: Parameters<typeof client.auth.password.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthPasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
