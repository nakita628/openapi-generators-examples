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

export function getServerQueryOptions(options?: Parameters<typeof client.server.get>[0]) {
  return {
    queryKey: getServerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.server.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServer<
  TData = Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.server.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.server.get>>, { error: null }>['data'],
          ReturnType<typeof getServerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.server.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.server.get({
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

export function getCapabilitiesQueryKey() {
  return ['capabilities', '/capabilities'] as const
}

export function getCapabilitiesQueryOptions(
  options?: Parameters<typeof client.capabilities.get>[0],
) {
  return {
    queryKey: getCapabilitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCapabilities<
  TData = Extract<Awaited<ReturnType<typeof client.capabilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.capabilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.capabilities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.capabilities.get>>, { error: null }>['data'],
          ReturnType<typeof getCapabilitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCapabilitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.capabilities.get({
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

export function getOpenapiJsonQueryKey() {
  return ['openapi.json', '/openapi.json'] as const
}

export function getOpenapiJsonQueryOptions(
  options?: Parameters<(typeof client)['openapi.json']['get']>[0],
) {
  return {
    queryKey: getOpenapiJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOpenapiJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOpenapiJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['openapi.json'].get({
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

export function getAuthGrantsQueryKey(options?: Parameters<typeof client.auth.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth', '/auth/grants', keyArgs] as const
}

export function getAuthGrantsQueryOptions(options?: Parameters<typeof client.auth.grants.get>[0]) {
  return {
    queryKey: getAuthGrantsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.auth.grants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthGrants<
  TData = Extract<Awaited<ReturnType<typeof client.auth.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.grants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.auth.grants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.auth.grants.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthGrantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.grants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthGrantsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.auth.grants.get({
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

export function getTracksQueryKey(options?: Parameters<typeof client.tracks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks', keyArgs] as const
}

export function getTracksQueryOptions(options?: Parameters<typeof client.tracks.get>[0]) {
  return {
    queryKey: getTracksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tracks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTracks<
  TData = Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tracks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tracks.get>>, { error: null }>['data'],
          ReturnType<typeof getTracksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tracks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTracksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tracks.get({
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

export function getOpenapiYamlQueryKey() {
  return ['openapi.yaml', '/openapi.yaml'] as const
}

export function getOpenapiYamlQueryOptions(
  options?: Parameters<(typeof client)['openapi.yaml']['get']>[0],
) {
  return {
    queryKey: getOpenapiYamlQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['openapi.yaml'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOpenapiYaml<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.yaml']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.yaml']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.yaml']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.yaml']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOpenapiYamlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.yaml']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOpenapiYamlQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['openapi.yaml'].get({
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

export function getDeleteAuthGrantsIdMutationKey() {
  return ['auth', '/auth/grants/{id}', 'DELETE'] as const
}

export function getDeleteAuthGrantsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.grants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.grants>[0]>) {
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
      const { data, error } = await client.auth.grants(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthGrantsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.grants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.grants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthGrantsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTracksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tracks>[0]>,
  options?: Parameters<ReturnType<typeof client.tracks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tracks', '/tracks/{id}', toValue(params), keyArgs] as const
}

export function getTracksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tracks>[0]>,
  options?: Parameters<ReturnType<typeof client.tracks>['get']>[0],
) {
  return {
    queryKey: computed(() => getTracksIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tracks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTracksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tracks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tracks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTracksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTracksIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tracks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function usePostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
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
  const mutationDefaults = getPostAuthLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthSetup<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.setup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.setup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.setup.post>[0]
            options?: Parameters<typeof client.auth.setup.post>[1]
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
  const mutationDefaults = getPostAuthSetupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.password.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.password.post>[0]
            options?: Parameters<typeof client.auth.password.post>[1]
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
  const mutationDefaults = getPostAuthPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
