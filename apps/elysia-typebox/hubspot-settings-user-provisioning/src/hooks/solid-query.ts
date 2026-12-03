import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSettingsUsers202609QueryKey(
  options?: Parameters<(typeof client.settings.users)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/users/2026-09', keyArgs] as const
}

export function getSettingsUsers202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings.users)['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsUsers202609QueryKey>
  >({
    queryKey: getSettingsUsers202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.users['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsUsers202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings.users)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsUsers202609QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings.users)['2026-09']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsUsers202609QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSettingsUsers202609MutationKey() {
  return ['settings', '/settings/users/2026-09', 'POST'] as const
}

export function getPostSettingsUsers202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings.users)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.settings.users)['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsUsers202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.users['2026-09'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSettingsUsers202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings.users)['2026-09']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.settings.users)['2026-09']['post']>[0]
            options?: Parameters<(typeof client.settings.users)['2026-09']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsUsers202609MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSettingsUsers202609RolesQueryKey() {
  return ['settings', '/settings/users/2026-09/roles'] as const
}

export function getSettingsUsers202609RolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings.users)['2026-09']['roles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsUsers202609RolesQueryKey>
  >({
    queryKey: getSettingsUsers202609RolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.users['2026-09'].roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsUsers202609Roles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings.users)['2026-09']['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsUsers202609RolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings.users)['2026-09']['roles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsUsers202609RolesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSettingsUsers202609SeatsQueryKey() {
  return ['settings', '/settings/users/2026-09/seats'] as const
}

export function getSettingsUsers202609SeatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings.users)['2026-09']['seats']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsUsers202609SeatsQueryKey>
  >({
    queryKey: getSettingsUsers202609SeatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.users['2026-09'].seats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsUsers202609Seats<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings.users)['2026-09']['seats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsUsers202609SeatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings.users)['2026-09']['seats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsUsers202609SeatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSettingsUsers202609TeamsQueryKey() {
  return ['settings', '/settings/users/2026-09/teams'] as const
}

export function getSettingsUsers202609TeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings.users)['2026-09']['teams']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsUsers202609TeamsQueryKey>
  >({
    queryKey: getSettingsUsers202609TeamsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.users['2026-09'].teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsUsers202609Teams<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.settings.users)['2026-09']['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsUsers202609TeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings.users)['2026-09']['teams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsUsers202609TeamsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSettingsUsers202609UserIdQueryKey(
  params: Parameters<(typeof client.settings.users)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings', '/settings/users/2026-09/{userId}', params, keyArgs] as const
}

export function getSettingsUsers202609UserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.settings.users)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsUsers202609UserIdQueryKey>
  >({
    queryKey: getSettingsUsers202609UserIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.users['2026-09'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsUsers202609UserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.settings.users)['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsUsers202609UserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsUsers202609UserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutSettingsUsers202609UserIdMutationKey() {
  return ['settings', '/settings/users/2026-09/{userId}', 'PUT'] as const
}

export function getPutSettingsUsers202609UserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.settings.users)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsUsers202609UserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.users['2026-09'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSettingsUsers202609UserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.settings.users)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSettingsUsers202609UserIdMutationOptions<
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

export function getDeleteSettingsUsers202609UserIdMutationKey() {
  return ['settings', '/settings/users/2026-09/{userId}', 'DELETE'] as const
}

export function getDeleteSettingsUsers202609UserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.settings.users)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsUsers202609UserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.users['2026-09'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSettingsUsers202609UserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.settings.users)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.settings.users)['2026-09']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSettingsUsers202609UserIdMutationOptions<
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
