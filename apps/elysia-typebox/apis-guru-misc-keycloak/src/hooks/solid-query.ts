import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getIdKey() {
  return ['{id}'] as const
}

export function getRealmKey() {
  return ['{realm}'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostIndexMutationKey() {
  return ['', '/', 'POST'] as const
}

export function getPostIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
          TError,
          { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIdNameQueryKey(params: Parameters<typeof client>[0]) {
  return ['{id}', '/{id}/name', params] as const
}

export function getIdNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['name']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['name']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['name']['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['name']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIdNameQueryKey>
  >({
    queryKey: getIdNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIdName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['name']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['name']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['name']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['name']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRealmQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}', params] as const
}

export function getRealmQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRealmQueryKey>
  >({
    queryKey: getRealmQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealm<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRealmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutRealmMutationKey() {
  return ['{realm}', '/{realm}', 'PUT'] as const
}

export function getPutRealmMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['put']>[0]
      options?: Parameters<ReturnType<typeof client>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealm<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['put']>[0]
            options?: Parameters<ReturnType<typeof client>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRealmMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRealmMutationKey() {
  return ['{realm}', '/{realm}', 'DELETE'] as const
}

export function getDeleteRealmMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['delete']>[0]
      options?: Parameters<ReturnType<typeof client>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealm<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['delete']>[0]
            options?: Parameters<ReturnType<typeof client>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRealmMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmAdminEventsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['admin-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/admin-events', params, keyArgs] as const
}

export function getRealmAdminEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['admin-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['admin-events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['admin-events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['admin-events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAdminEventsQueryKey>
  >({
    queryKey: getRealmAdminEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['admin-events'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAdminEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['admin-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['admin-events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['admin-events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAdminEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['admin-events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmAdminEventsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteRealmAdminEventsMutationKey() {
  return ['{realm}', '/{realm}/admin-events', 'DELETE'] as const
}

export function getDeleteRealmAdminEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['admin-events']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['admin-events']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['admin-events']['delete']>[0]
      options?: Parameters<ReturnType<typeof client>['admin-events']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmAdminEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['admin-events'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmAdminEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['admin-events']['delete']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['admin-events']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['admin-events']['delete']>[0]
            options?: Parameters<ReturnType<typeof client>['admin-events']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRealmAdminEventsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRealmAttackDetectionBruteForceUsersMutationKey() {
  return ['{realm}', '/{realm}/attack-detection/brute-force/users', 'DELETE'] as const
}

export function getDeleteRealmAttackDetectionBruteForceUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client>['attack-detection']['brute-force']['users']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client>['attack-detection']['brute-force']['users']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmAttackDetectionBruteForceUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['attack-detection']['brute-force'].users.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmAttackDetectionBruteForceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']['delete']>
    >['error'],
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
            Awaited<
              ReturnType<
                ReturnType<typeof client>['attack-detection']['brute-force']['users']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client>['attack-detection']['brute-force']['users']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client>['attack-detection']['brute-force']['users']['delete']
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
    const mutationDefaults = getDeleteRealmAttackDetectionBruteForceUsersMutationOptions<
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

export function getRealmAttackDetectionBruteForceUsersUserIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['attack-detection']['brute-force']['users']>[0],
) {
  return [
    '{realm}',
    '/{realm}/attack-detection/brute-force/users/{userId}',
    params,
    params2,
  ] as const
}

export function getRealmAttackDetectionBruteForceUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['attack-detection']['brute-force']['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAttackDetectionBruteForceUsersUserIdQueryKey>
  >({
    queryKey: getRealmAttackDetectionBruteForceUsersUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['attack-detection']['brute-force'].users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAttackDetectionBruteForceUsersUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<
    ReturnType<typeof client>['attack-detection']['brute-force']['users']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['attack-detection']['brute-force']['users']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAttackDetectionBruteForceUsersUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAttackDetectionBruteForceUsersUserIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRealmAttackDetectionBruteForceUsersUserIdMutationKey() {
  return ['{realm}', '/{realm}/attack-detection/brute-force/users/{userId}', 'DELETE'] as const
}

export function getDeleteRealmAttackDetectionBruteForceUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['attack-detection']['brute-force']['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['attack-detection']['brute-force']['users']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmAttackDetectionBruteForceUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['attack-detection']['brute-force'].users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmAttackDetectionBruteForceUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<
    ReturnType<typeof client>['attack-detection']['brute-force']['users']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['attack-detection']['brute-force']['users']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client>['attack-detection']['brute-force']['users']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['attack-detection']['brute-force']['users']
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
    const mutationDefaults = getDeleteRealmAttackDetectionBruteForceUsersUserIdMutationOptions<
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

export function getRealmAuthenticationAuthenticatorProvidersQueryKey(
  params: Parameters<typeof client>[0],
) {
  return ['{realm}', '/{realm}/authentication/authenticator-providers', params] as const
}

export function getRealmAuthenticationAuthenticatorProvidersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['authenticator-providers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['authenticator-providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<
    ReturnType<typeof client>['authentication']['authenticator-providers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client>['authentication']['authenticator-providers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationAuthenticatorProvidersQueryKey>
  >({
    queryKey: getRealmAuthenticationAuthenticatorProvidersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).authentication['authenticator-providers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationAuthenticatorProviders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['authenticator-providers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['authenticator-providers']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['authenticator-providers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationAuthenticatorProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['authentication']['authenticator-providers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationAuthenticatorProvidersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmAuthenticationClientAuthenticatorProvidersQueryKey(
  params: Parameters<typeof client>[0],
) {
  return ['{realm}', '/{realm}/authentication/client-authenticator-providers', params] as const
}

export function getRealmAuthenticationClientAuthenticatorProvidersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<
    ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationClientAuthenticatorProvidersQueryKey>
  >({
    queryKey: getRealmAuthenticationClientAuthenticatorProvidersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).authentication[
        'client-authenticator-providers'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationClientAuthenticatorProviders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationClientAuthenticatorProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationClientAuthenticatorProvidersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmAuthenticationConfigDescriptionProviderIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['config-description']>[0],
) {
  return [
    '{realm}',
    '/{realm}/authentication/config-description/{providerId}',
    params,
    params2,
  ] as const
}

export function getRealmAuthenticationConfigDescriptionProviderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['config-description']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationConfigDescriptionProviderIdQueryKey>
  >({
    queryKey: getRealmAuthenticationConfigDescriptionProviderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .authentication['config-description'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationConfigDescriptionProviderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['config-description']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationConfigDescriptionProviderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationConfigDescriptionProviderIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmAuthenticationConfigIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['config']>[0],
) {
  return ['{realm}', '/{realm}/authentication/config/{id}', params, params2] as const
}

export function getRealmAuthenticationConfigIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['config']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['authentication']['config']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationConfigIdQueryKey>
  >({
    queryKey: getRealmAuthenticationConfigIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .authentication.config(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['config']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationConfigIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['authentication']['config']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationConfigIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmAuthenticationConfigIdMutationKey() {
  return ['{realm}', '/{realm}/authentication/config/{id}', 'PUT'] as const
}

export function getPutRealmAuthenticationConfigIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['config']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['authentication']['config']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['config']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmAuthenticationConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).authentication.config(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmAuthenticationConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['config']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['config']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['config']>['put']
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
    const mutationDefaults = getPutRealmAuthenticationConfigIdMutationOptions<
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

export function getDeleteRealmAuthenticationConfigIdMutationKey() {
  return ['{realm}', '/{realm}/authentication/config/{id}', 'DELETE'] as const
}

export function getDeleteRealmAuthenticationConfigIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['config']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['config']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['config']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmAuthenticationConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication.config(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmAuthenticationConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['config']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['authentication']['config']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['config']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['config']>['delete']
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
    const mutationDefaults = getDeleteRealmAuthenticationConfigIdMutationOptions<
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

export function getPostRealmAuthenticationExecutionsMutationKey() {
  return ['{realm}', '/{realm}/authentication/executions', 'POST'] as const
}

export function getPostRealmAuthenticationExecutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['authentication']['executions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['authentication']['executions']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['authentication']['executions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).authentication.executions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['executions']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['authentication']['executions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['authentication']['executions']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client>['authentication']['executions']['post']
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
    const mutationDefaults = getPostRealmAuthenticationExecutionsMutationOptions<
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

export function getRealmAuthenticationExecutionsExecutionIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
) {
  return ['{realm}', '/{realm}/authentication/executions/{executionId}', params, params2] as const
}

export function getRealmAuthenticationExecutionsExecutionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationExecutionsExecutionIdQueryKey>
  >({
    queryKey: getRealmAuthenticationExecutionsExecutionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .authentication.executions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationExecutionsExecutionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationExecutionsExecutionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationExecutionsExecutionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRealmAuthenticationExecutionsExecutionIdMutationKey() {
  return ['{realm}', '/{realm}/authentication/executions/{executionId}', 'DELETE'] as const
}

export function getDeleteRealmAuthenticationExecutionsExecutionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['executions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['authentication']['executions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['executions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['executions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmAuthenticationExecutionsExecutionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication.executions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmAuthenticationExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['executions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['authentication']['executions']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['executions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['executions']>['delete']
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
    const mutationDefaults = getDeleteRealmAuthenticationExecutionsExecutionIdMutationOptions<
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

export function getPostRealmAuthenticationExecutionsExecutionIdConfigMutationKey() {
  return ['{realm}', '/{realm}/authentication/executions/{executionId}/config', 'POST'] as const
}

export function getPostRealmAuthenticationExecutionsExecutionIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['executions']>['config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['authentication']['executions']>['config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['executions']>['config']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['executions']>['config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationExecutionsExecutionIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication.executions(params2)
        .config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationExecutionsExecutionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['executions']>['config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['authentication']['executions']
                >['config']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['executions']
              >['config']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['executions']
              >['config']['post']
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
    const mutationDefaults = getPostRealmAuthenticationExecutionsExecutionIdConfigMutationOptions<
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

export function getPostRealmAuthenticationExecutionsExecutionIdLowerPriorityMutationKey() {
  return [
    '{realm}',
    '/{realm}/authentication/executions/{executionId}/lower-priority',
    'POST',
  ] as const
}

export function getPostRealmAuthenticationExecutionsExecutionIdLowerPriorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['executions']
        >['lower-priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['authentication']['executions']
          >['lower-priority']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['executions']
        >['lower-priority']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['executions']
        >['lower-priority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationExecutionsExecutionIdLowerPriorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication.executions(params2)
        ['lower-priority'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationExecutionsExecutionIdLowerPriority<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['executions']
        >['lower-priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['authentication']['executions']
                >['lower-priority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['executions']
              >['lower-priority']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['executions']
              >['lower-priority']['post']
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
      getPostRealmAuthenticationExecutionsExecutionIdLowerPriorityMutationOptions<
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

export function getPostRealmAuthenticationExecutionsExecutionIdRaisePriorityMutationKey() {
  return [
    '{realm}',
    '/{realm}/authentication/executions/{executionId}/raise-priority',
    'POST',
  ] as const
}

export function getPostRealmAuthenticationExecutionsExecutionIdRaisePriorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['executions']
        >['raise-priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['authentication']['executions']
          >['raise-priority']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['executions']
        >['raise-priority']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['executions']
        >['raise-priority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationExecutionsExecutionIdRaisePriorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication.executions(params2)
        ['raise-priority'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationExecutionsExecutionIdRaisePriority<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['executions']
        >['raise-priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['executions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['authentication']['executions']
                >['raise-priority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['executions']
              >['raise-priority']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['executions']
              >['raise-priority']['post']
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
      getPostRealmAuthenticationExecutionsExecutionIdRaisePriorityMutationOptions<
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

export function getRealmAuthenticationFlowsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/authentication/flows', params] as const
}

export function getRealmAuthenticationFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['authentication']['flows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationFlowsQueryKey>
  >({
    queryKey: getRealmAuthenticationFlowsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).authentication.flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationFlows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationFlowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['authentication']['flows']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationFlowsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmAuthenticationFlowsMutationKey() {
  return ['{realm}', '/{realm}/authentication/flows', 'POST'] as const
}

export function getPostRealmAuthenticationFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['authentication']['flows']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['authentication']['flows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).authentication.flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['authentication']['flows']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['authentication']['flows']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmAuthenticationFlowsMutationOptions<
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

export function getPostRealmAuthenticationFlowsFlowAliasCopyMutationKey() {
  return ['{realm}', '/{realm}/authentication/flows/{flowAlias}/copy', 'POST'] as const
}

export function getPostRealmAuthenticationFlowsFlowAliasCopyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['copy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['copy']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['copy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationFlowsFlowAliasCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication.flows(params2)
        .copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationFlowsFlowAliasCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['authentication']['flows']>['copy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['flows']>['copy']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['flows']>['copy']['post']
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
    const mutationDefaults = getPostRealmAuthenticationFlowsFlowAliasCopyMutationOptions<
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

export function getRealmAuthenticationFlowsFlowAliasExecutionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
) {
  return [
    '{realm}',
    '/{realm}/authentication/flows/{flowAlias}/executions',
    params,
    params2,
  ] as const
}

export function getRealmAuthenticationFlowsFlowAliasExecutionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationFlowsFlowAliasExecutionsQueryKey>
  >({
    queryKey: getRealmAuthenticationFlowsFlowAliasExecutionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .authentication.flows(params2)
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationFlowsFlowAliasExecutions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['authentication']['flows']
                >['executions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationFlowsFlowAliasExecutionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationFlowsFlowAliasExecutionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmAuthenticationFlowsFlowAliasExecutionsMutationKey() {
  return ['{realm}', '/{realm}/authentication/flows/{flowAlias}/executions', 'PUT'] as const
}

export function getPutRealmAuthenticationFlowsFlowAliasExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmAuthenticationFlowsFlowAliasExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication.flows(params2)
        .executions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmAuthenticationFlowsFlowAliasExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['authentication']['flows']
                >['executions']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['put']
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
    const mutationDefaults = getPutRealmAuthenticationFlowsFlowAliasExecutionsMutationOptions<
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

export function getPostRealmAuthenticationFlowsFlowAliasExecutionsExecutionMutationKey() {
  return [
    '{realm}',
    '/{realm}/authentication/flows/{flowAlias}/executions/execution',
    'POST',
  ] as const
}

export function getPostRealmAuthenticationFlowsFlowAliasExecutionsExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['flows']
        >['executions']['execution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['authentication']['flows']
          >['executions']['execution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['flows']
        >['executions']['execution']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['flows']
        >['executions']['execution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationFlowsFlowAliasExecutionsExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication.flows(params2)
        .executions.execution.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationFlowsFlowAliasExecutionsExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['flows']
        >['executions']['execution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['authentication']['flows']
                >['executions']['execution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['flows']
              >['executions']['execution']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['flows']
              >['executions']['execution']['post']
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
      getPostRealmAuthenticationFlowsFlowAliasExecutionsExecutionMutationOptions<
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

export function getPostRealmAuthenticationFlowsFlowAliasExecutionsFlowMutationKey() {
  return ['{realm}', '/{realm}/authentication/flows/{flowAlias}/executions/flow', 'POST'] as const
}

export function getPostRealmAuthenticationFlowsFlowAliasExecutionsFlowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['flows']
        >['executions']['flow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['authentication']['flows']
          >['executions']['flow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['flows']
        >['executions']['flow']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['flows']
        >['executions']['flow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationFlowsFlowAliasExecutionsFlowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication.flows(params2)
        .executions.flow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationFlowsFlowAliasExecutionsFlow<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['flows']
        >['executions']['flow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['authentication']['flows']
                >['executions']['flow']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['flows']
              >['executions']['flow']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['flows']
              >['executions']['flow']['post']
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
    const mutationDefaults = getPostRealmAuthenticationFlowsFlowAliasExecutionsFlowMutationOptions<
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

export function getRealmAuthenticationFlowsIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
) {
  return ['{realm}', '/{realm}/authentication/flows/{id}', params, params2] as const
}

export function getRealmAuthenticationFlowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationFlowsIdQueryKey>
  >({
    queryKey: getRealmAuthenticationFlowsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .authentication.flows(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationFlowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationFlowsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationFlowsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmAuthenticationFlowsIdMutationKey() {
  return ['{realm}', '/{realm}/authentication/flows/{id}', 'PUT'] as const
}

export function getPutRealmAuthenticationFlowsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['authentication']['flows']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmAuthenticationFlowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).authentication.flows(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmAuthenticationFlowsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['flows']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['flows']>['put']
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
    const mutationDefaults = getPutRealmAuthenticationFlowsIdMutationOptions<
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

export function getDeleteRealmAuthenticationFlowsIdMutationKey() {
  return ['{realm}', '/{realm}/authentication/flows/{id}', 'DELETE'] as const
}

export function getDeleteRealmAuthenticationFlowsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['flows']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmAuthenticationFlowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication.flows(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmAuthenticationFlowsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['flows']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['flows']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['flows']>['delete']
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
    const mutationDefaults = getDeleteRealmAuthenticationFlowsIdMutationOptions<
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

export function getRealmAuthenticationFormActionProvidersQueryKey(
  params: Parameters<typeof client>[0],
) {
  return ['{realm}', '/{realm}/authentication/form-action-providers', params] as const
}

export function getRealmAuthenticationFormActionProvidersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['form-action-providers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['form-action-providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<
    ReturnType<typeof client>['authentication']['form-action-providers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client>['authentication']['form-action-providers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationFormActionProvidersQueryKey>
  >({
    queryKey: getRealmAuthenticationFormActionProvidersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).authentication['form-action-providers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationFormActionProviders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['form-action-providers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['form-action-providers']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['form-action-providers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationFormActionProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['authentication']['form-action-providers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationFormActionProvidersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmAuthenticationFormProvidersQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/authentication/form-providers', params] as const
}

export function getRealmAuthenticationFormProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['form-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['form-providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['authentication']['form-providers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['authentication']['form-providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationFormProvidersQueryKey>
  >({
    queryKey: getRealmAuthenticationFormProvidersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).authentication['form-providers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationFormProviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['form-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['form-providers']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client>['authentication']['form-providers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationFormProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['authentication']['form-providers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationFormProvidersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmAuthenticationPerClientConfigDescriptionQueryKey(
  params: Parameters<typeof client>[0],
) {
  return ['{realm}', '/{realm}/authentication/per-client-config-description', params] as const
}

export function getRealmAuthenticationPerClientConfigDescriptionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['per-client-config-description']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['per-client-config-description']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<
    ReturnType<typeof client>['authentication']['per-client-config-description']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client>['authentication']['per-client-config-description']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationPerClientConfigDescriptionQueryKey>
  >({
    queryKey: getRealmAuthenticationPerClientConfigDescriptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).authentication[
        'per-client-config-description'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationPerClientConfigDescription<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['per-client-config-description']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['per-client-config-description']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['per-client-config-description']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationPerClientConfigDescriptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['authentication']['per-client-config-description']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationPerClientConfigDescriptionQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmAuthenticationRegisterRequiredActionMutationKey() {
  return ['{realm}', '/{realm}/authentication/register-required-action', 'POST'] as const
}

export function getPostRealmAuthenticationRegisterRequiredActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['register-required-action']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client>['authentication']['register-required-action']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client>['authentication']['register-required-action']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client>['authentication']['register-required-action']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationRegisterRequiredActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).authentication['register-required-action'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationRegisterRequiredAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['register-required-action']['post']>
    >['error'],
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
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['register-required-action']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client>['authentication']['register-required-action']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client>['authentication']['register-required-action']['post']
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
    const mutationDefaults = getPostRealmAuthenticationRegisterRequiredActionMutationOptions<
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

export function getRealmAuthenticationRequiredActionsQueryKey(
  params: Parameters<typeof client>[0],
) {
  return ['{realm}', '/{realm}/authentication/required-actions', params] as const
}

export function getRealmAuthenticationRequiredActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['required-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['required-actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['authentication']['required-actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['authentication']['required-actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationRequiredActionsQueryKey>
  >({
    queryKey: getRealmAuthenticationRequiredActionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).authentication['required-actions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationRequiredActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['required-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['required-actions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client>['authentication']['required-actions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationRequiredActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['authentication']['required-actions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationRequiredActionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmAuthenticationRequiredActionsAliasQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
) {
  return ['{realm}', '/{realm}/authentication/required-actions/{alias}', params, params2] as const
}

export function getRealmAuthenticationRequiredActionsAliasQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationRequiredActionsAliasQueryKey>
  >({
    queryKey: getRealmAuthenticationRequiredActionsAliasQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .authentication['required-actions'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationRequiredActionsAlias<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationRequiredActionsAliasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationRequiredActionsAliasQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmAuthenticationRequiredActionsAliasMutationKey() {
  return ['{realm}', '/{realm}/authentication/required-actions/{alias}', 'PUT'] as const
}

export function getPutRealmAuthenticationRequiredActionsAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmAuthenticationRequiredActionsAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication['required-actions'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmAuthenticationRequiredActionsAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['put']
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
    const mutationDefaults = getPutRealmAuthenticationRequiredActionsAliasMutationOptions<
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

export function getDeleteRealmAuthenticationRequiredActionsAliasMutationKey() {
  return ['{realm}', '/{realm}/authentication/required-actions/{alias}', 'DELETE'] as const
}

export function getDeleteRealmAuthenticationRequiredActionsAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmAuthenticationRequiredActionsAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication['required-actions'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmAuthenticationRequiredActionsAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['authentication']['required-actions']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['delete']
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
    const mutationDefaults = getDeleteRealmAuthenticationRequiredActionsAliasMutationOptions<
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

export function getPostRealmAuthenticationRequiredActionsAliasLowerPriorityMutationKey() {
  return [
    '{realm}',
    '/{realm}/authentication/required-actions/{alias}/lower-priority',
    'POST',
  ] as const
}

export function getPostRealmAuthenticationRequiredActionsAliasLowerPriorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['required-actions']
        >['lower-priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['authentication']['required-actions']
          >['lower-priority']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['required-actions']
        >['lower-priority']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['required-actions']
        >['lower-priority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationRequiredActionsAliasLowerPriorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication['required-actions'](params2)
        ['lower-priority'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationRequiredActionsAliasLowerPriority<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['required-actions']
        >['lower-priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['authentication']['required-actions']
                >['lower-priority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['required-actions']
              >['lower-priority']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['required-actions']
              >['lower-priority']['post']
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
      getPostRealmAuthenticationRequiredActionsAliasLowerPriorityMutationOptions<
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

export function getPostRealmAuthenticationRequiredActionsAliasRaisePriorityMutationKey() {
  return [
    '{realm}',
    '/{realm}/authentication/required-actions/{alias}/raise-priority',
    'POST',
  ] as const
}

export function getPostRealmAuthenticationRequiredActionsAliasRaisePriorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['required-actions']
        >['raise-priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['authentication']['required-actions']
          >['raise-priority']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['required-actions']
        >['raise-priority']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client>['authentication']['required-actions']
        >['raise-priority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmAuthenticationRequiredActionsAliasRaisePriorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .authentication['required-actions'](params2)
        ['raise-priority'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmAuthenticationRequiredActionsAliasRaisePriority<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['authentication']['required-actions']
        >['raise-priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['authentication']['required-actions']
                >['raise-priority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['required-actions']
              >['raise-priority']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['authentication']['required-actions']
              >['raise-priority']['post']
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
      getPostRealmAuthenticationRequiredActionsAliasRaisePriorityMutationOptions<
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

export function getRealmAuthenticationUnregisteredRequiredActionsQueryKey(
  params: Parameters<typeof client>[0],
) {
  return ['{realm}', '/{realm}/authentication/unregistered-required-actions', params] as const
}

export function getRealmAuthenticationUnregisteredRequiredActionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<
    ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmAuthenticationUnregisteredRequiredActionsQueryKey>
  >({
    queryKey: getRealmAuthenticationUnregisteredRequiredActionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).authentication[
        'unregistered-required-actions'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmAuthenticationUnregisteredRequiredActions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmAuthenticationUnregisteredRequiredActionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmAuthenticationUnregisteredRequiredActionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClearKeysCacheMutationKey() {
  return ['{realm}', '/{realm}/clear-keys-cache', 'POST'] as const
}

export function getPostRealmClearKeysCacheMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-keys-cache']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['clear-keys-cache']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['clear-keys-cache']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['clear-keys-cache']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClearKeysCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['clear-keys-cache'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClearKeysCache<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-keys-cache']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['clear-keys-cache']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['clear-keys-cache']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['clear-keys-cache']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmClearKeysCacheMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRealmClearRealmCacheMutationKey() {
  return ['{realm}', '/{realm}/clear-realm-cache', 'POST'] as const
}

export function getPostRealmClearRealmCacheMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-realm-cache']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['clear-realm-cache']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['clear-realm-cache']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['clear-realm-cache']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClearRealmCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['clear-realm-cache'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClearRealmCache<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-realm-cache']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['clear-realm-cache']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['clear-realm-cache']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['clear-realm-cache']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmClearRealmCacheMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRealmClearUserCacheMutationKey() {
  return ['{realm}', '/{realm}/clear-user-cache', 'POST'] as const
}

export function getPostRealmClearUserCacheMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-user-cache']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['clear-user-cache']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['clear-user-cache']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['clear-user-cache']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClearUserCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['clear-user-cache'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClearUserCache<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-user-cache']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['clear-user-cache']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['clear-user-cache']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['clear-user-cache']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmClearUserCacheMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRealmClientDescriptionConverterMutationKey() {
  return ['{realm}', '/{realm}/client-description-converter', 'POST'] as const
}

export function getPostRealmClientDescriptionConverterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-description-converter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['client-description-converter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['client-description-converter']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['client-description-converter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientDescriptionConverterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['client-description-converter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientDescriptionConverter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-description-converter']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['client-description-converter']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['client-description-converter']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client>['client-description-converter']['post']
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
    const mutationDefaults = getPostRealmClientDescriptionConverterMutationOptions<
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

export function getRealmClientRegistrationPolicyProvidersQueryKey(
  params: Parameters<typeof client>[0],
) {
  return ['{realm}', '/{realm}/client-registration-policy/providers', params] as const
}

export function getRealmClientRegistrationPolicyProvidersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client>['client-registration-policy']['providers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['client-registration-policy']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<
    ReturnType<typeof client>['client-registration-policy']['providers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client>['client-registration-policy']['providers']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientRegistrationPolicyProvidersQueryKey>
  >({
    queryKey: getRealmClientRegistrationPolicyProvidersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['client-registration-policy'].providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientRegistrationPolicyProviders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client>['client-registration-policy']['providers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['client-registration-policy']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['client-registration-policy']['providers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientRegistrationPolicyProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['client-registration-policy']['providers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientRegistrationPolicyProvidersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientScopesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/client-scopes', params] as const
}

export function getRealmClientScopesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['client-scopes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesQueryKey>
  >({
    queryKey: getRealmClientScopesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['client-scopes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['client-scopes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmClientScopesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRealmClientScopesMutationKey() {
  return ['{realm}', '/{realm}/client-scopes', 'POST'] as const
}

export function getPostRealmClientScopesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['client-scopes']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['client-scopes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientScopesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['client-scopes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientScopes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['client-scopes']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['client-scopes']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmClientScopesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmClientScopesId1ProtocolMappersModelsId2QueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientScopesId1ProtocolMappersModelsId2QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesId1ProtocolMappersModelsId2QueryKey>
  >({
    queryKey: getRealmClientScopesId1ProtocolMappersModelsId2QueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['protocol-mappers'].models(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesId1ProtocolMappersModelsId2<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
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
                    ReturnType<typeof client>['client-scopes']
                  >['protocol-mappers']['models']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesId1ProtocolMappersModelsId2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesId1ProtocolMappersModelsId2QueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmClientScopesId1ProtocolMappersModelsId2MutationKey() {
  return ['{realm}', '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}', 'PUT'] as const
}

export function getPutRealmClientScopesId1ProtocolMappersModelsId2MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmClientScopesId1ProtocolMappersModelsId2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['protocol-mappers'].models(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmClientScopesId1ProtocolMappersModelsId2<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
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
                    ReturnType<typeof client>['client-scopes']
                  >['protocol-mappers']['models']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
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
    const mutationDefaults = getPutRealmClientScopesId1ProtocolMappersModelsId2MutationOptions<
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

export function getDeleteRealmClientScopesId1ProtocolMappersModelsId2MutationKey() {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}',
    'DELETE',
  ] as const
}

export function getDeleteRealmClientScopesId1ProtocolMappersModelsId2MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientScopesId1ProtocolMappersModelsId2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['protocol-mappers'].models(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientScopesId1ProtocolMappersModelsId2<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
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
                    ReturnType<typeof client>['client-scopes']
                  >['protocol-mappers']['models']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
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
    const mutationDefaults = getDeleteRealmClientScopesId1ProtocolMappersModelsId2MutationOptions<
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

export function getRealmClientScopesIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return ['{realm}', '/{realm}/client-scopes/{id}', params, params2] as const
}

export function getRealmClientScopesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesIdQueryKey>
  >({
    queryKey: getRealmClientScopesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmClientScopesIdMutationKey() {
  return ['{realm}', '/{realm}/client-scopes/{id}', 'PUT'] as const
}

export function getPutRealmClientScopesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmClientScopesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['client-scopes'](params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmClientScopesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRealmClientScopesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteRealmClientScopesIdMutationKey() {
  return ['{realm}', '/{realm}/client-scopes/{id}', 'DELETE'] as const
}

export function getDeleteRealmClientScopesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientScopesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['client-scopes'](params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientScopesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['client-scopes']>['delete']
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
    const mutationDefaults = getDeleteRealmClientScopesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmClientScopesIdProtocolMappersAddModelsMutationKey() {
  return ['{realm}', '/{realm}/client-scopes/{id}/protocol-mappers/add-models', 'POST'] as const
}

export function getPostRealmClientScopesIdProtocolMappersAddModelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['protocol-mappers']['add-models']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['client-scopes']
          >['protocol-mappers']['add-models']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['protocol-mappers']['add-models']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['protocol-mappers']['add-models']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientScopesIdProtocolMappersAddModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['protocol-mappers']['add-models'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientScopesIdProtocolMappersAddModels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['protocol-mappers']['add-models']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['client-scopes']
                >['protocol-mappers']['add-models']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['client-scopes']
              >['protocol-mappers']['add-models']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['client-scopes']
              >['protocol-mappers']['add-models']['post']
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
    const mutationDefaults = getPostRealmClientScopesIdProtocolMappersAddModelsMutationOptions<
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

export function getRealmClientScopesIdProtocolMappersModelsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/protocol-mappers/models',
    params,
    params2,
  ] as const
}

export function getRealmClientScopesIdProtocolMappersModelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['client-scopes']
          >['protocol-mappers']['models']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesIdProtocolMappersModelsQueryKey>
  >({
    queryKey: getRealmClientScopesIdProtocolMappersModelsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['protocol-mappers'].models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesIdProtocolMappersModels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['client-scopes']
                >['protocol-mappers']['models']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesIdProtocolMappersModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesIdProtocolMappersModelsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientScopesIdProtocolMappersModelsMutationKey() {
  return ['{realm}', '/{realm}/client-scopes/{id}/protocol-mappers/models', 'POST'] as const
}

export function getPostRealmClientScopesIdProtocolMappersModelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['client-scopes']
          >['protocol-mappers']['models']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientScopesIdProtocolMappersModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['protocol-mappers'].models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientScopesIdProtocolMappersModels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['client-scopes']
                >['protocol-mappers']['models']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['client-scopes']
              >['protocol-mappers']['models']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['client-scopes']
              >['protocol-mappers']['models']['post']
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
    const mutationDefaults = getPostRealmClientScopesIdProtocolMappersModelsMutationOptions<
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

export function getRealmClientScopesIdProtocolMappersProtocolProtocolQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/protocol-mappers/protocol/{protocol}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientScopesIdProtocolMappersProtocolProtocolQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesIdProtocolMappersProtocolProtocolQueryKey>
  >({
    queryKey: getRealmClientScopesIdProtocolMappersProtocolProtocolQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['protocol-mappers'].protocol(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesIdProtocolMappersProtocolProtocol<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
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
                    ReturnType<typeof client>['client-scopes']
                  >['protocol-mappers']['protocol']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesIdProtocolMappersProtocolProtocolQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesIdProtocolMappersProtocolProtocolQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientScopesIdScopeMappingsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return ['{realm}', '/{realm}/client-scopes/{id}/scope-mappings', params, params2] as const
}

export function getRealmClientScopesIdScopeMappingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesIdScopeMappingsQueryKey>
  >({
    queryKey: getRealmClientScopesIdScopeMappingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesIdScopeMappings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesIdScopeMappingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesIdScopeMappingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientScopesIdScopeMappingsClientsClientQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientScopesIdScopeMappingsClientsClientQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesIdScopeMappingsClientsClientQueryKey>
  >({
    queryKey: getRealmClientScopesIdScopeMappingsClientsClientQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].clients(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesIdScopeMappingsClientsClient<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesIdScopeMappingsClientsClientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesIdScopeMappingsClientsClientQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientScopesIdScopeMappingsClientsClientMutationKey() {
  return ['{realm}', '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}', 'POST'] as const
}

export function getPostRealmClientScopesIdScopeMappingsClientsClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientScopesIdScopeMappingsClientsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].clients(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientScopesIdScopeMappingsClientsClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
              >['post']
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
    const mutationDefaults = getPostRealmClientScopesIdScopeMappingsClientsClientMutationOptions<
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

export function getDeleteRealmClientScopesIdScopeMappingsClientsClientMutationKey() {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
    'DELETE',
  ] as const
}

export function getDeleteRealmClientScopesIdScopeMappingsClientsClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientScopesIdScopeMappingsClientsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].clients(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientScopesIdScopeMappingsClientsClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
    const mutationDefaults = getDeleteRealmClientScopesIdScopeMappingsClientsClientMutationOptions<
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

export function getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}/available',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
          >['available']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryKey>
  >({
    queryKey: getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].clients(params3)
        .available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesIdScopeMappingsClientsClientAvailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
                >['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
      >['available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}/composite',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >['composite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
          >['composite']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryKey>
  >({
    queryKey: getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].clients(params3)
        .composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesIdScopeMappingsClientsClientComposite<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
        >['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
                >['composite']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
      >['composite']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientScopesIdScopeMappingsRealmQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return ['{realm}', '/{realm}/client-scopes/{id}/scope-mappings/realm', params, params2] as const
}

export function getRealmClientScopesIdScopeMappingsRealmQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesIdScopeMappingsRealmQueryKey>
  >({
    queryKey: getRealmClientScopesIdScopeMappingsRealmQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesIdScopeMappingsRealm<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['client-scopes']
                >['scope-mappings']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesIdScopeMappingsRealmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesIdScopeMappingsRealmQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientScopesIdScopeMappingsRealmMutationKey() {
  return ['{realm}', '/{realm}/client-scopes/{id}/scope-mappings/realm', 'POST'] as const
}

export function getPostRealmClientScopesIdScopeMappingsRealmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientScopesIdScopeMappingsRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].realm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientScopesIdScopeMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['client-scopes']
                >['scope-mappings']['realm']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['client-scopes']
              >['scope-mappings']['realm']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['client-scopes']
              >['scope-mappings']['realm']['post']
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
    const mutationDefaults = getPostRealmClientScopesIdScopeMappingsRealmMutationOptions<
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

export function getDeleteRealmClientScopesIdScopeMappingsRealmMutationKey() {
  return ['{realm}', '/{realm}/client-scopes/{id}/scope-mappings/realm', 'DELETE'] as const
}

export function getDeleteRealmClientScopesIdScopeMappingsRealmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['client-scopes']
          >['scope-mappings']['realm']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientScopesIdScopeMappingsRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].realm.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientScopesIdScopeMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['client-scopes']
                >['scope-mappings']['realm']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['client-scopes']
              >['scope-mappings']['realm']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['client-scopes']
              >['scope-mappings']['realm']['delete']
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
    const mutationDefaults = getDeleteRealmClientScopesIdScopeMappingsRealmMutationOptions<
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

export function getRealmClientScopesIdScopeMappingsRealmAvailableQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/realm/available',
    params,
    params2,
  ] as const
}

export function getRealmClientScopesIdScopeMappingsRealmAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['scope-mappings']['realm']['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['scope-mappings']['realm']['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['client-scopes']
    >['scope-mappings']['realm']['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['client-scopes']
          >['scope-mappings']['realm']['available']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesIdScopeMappingsRealmAvailableQueryKey>
  >({
    queryKey: getRealmClientScopesIdScopeMappingsRealmAvailableQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].realm.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesIdScopeMappingsRealmAvailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['scope-mappings']['realm']['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['scope-mappings']['realm']['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['client-scopes']
                >['scope-mappings']['realm']['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesIdScopeMappingsRealmAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['client-scopes']
      >['scope-mappings']['realm']['available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesIdScopeMappingsRealmAvailableQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientScopesIdScopeMappingsRealmCompositeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/realm/composite',
    params,
    params2,
  ] as const
}

export function getRealmClientScopesIdScopeMappingsRealmCompositeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['scope-mappings']['realm']['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['scope-mappings']['realm']['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['client-scopes']
    >['scope-mappings']['realm']['composite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['client-scopes']
          >['scope-mappings']['realm']['composite']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientScopesIdScopeMappingsRealmCompositeQueryKey>
  >({
    queryKey: getRealmClientScopesIdScopeMappingsRealmCompositeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['client-scopes'](params2)
        ['scope-mappings'].realm.composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientScopesIdScopeMappingsRealmComposite<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['scope-mappings']['realm']['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['client-scopes']
        >['scope-mappings']['realm']['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['client-scopes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['client-scopes']
                >['scope-mappings']['realm']['composite']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientScopesIdScopeMappingsRealmCompositeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['client-scopes']
      >['scope-mappings']['realm']['composite']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientScopesIdScopeMappingsRealmCompositeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientSessionStatsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/client-session-stats', params] as const
}

export function getRealmClientSessionStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['client-session-stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-session-stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['client-session-stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['client-session-stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientSessionStatsQueryKey>
  >({
    queryKey: getRealmClientSessionStatsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['client-session-stats'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientSessionStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['client-session-stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-session-stats']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['client-session-stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientSessionStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['client-session-stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientSessionStatsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/clients', params, keyArgs] as const
}

export function getRealmClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['clients']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['clients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['clients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsQueryKey>
  >({
    queryKey: getRealmClientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['clients']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['clients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['clients']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmClientsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRealmClientsMutationKey() {
  return ['{realm}', '/{realm}/clients', 'POST'] as const
}

export function getPostRealmClientsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['clients']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['clients']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['clients']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['clients']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['clients']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['clients']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmClientsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmClientsInitialAccessQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/clients-initial-access', params] as const
}

export function getRealmClientsInitialAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['clients-initial-access']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsInitialAccessQueryKey>
  >({
    queryKey: getRealmClientsInitialAccessQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['clients-initial-access'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsInitialAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsInitialAccessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['clients-initial-access']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsInitialAccessQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientsInitialAccessMutationKey() {
  return ['{realm}', '/{realm}/clients-initial-access', 'POST'] as const
}

export function getPostRealmClientsInitialAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['clients-initial-access']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['clients-initial-access']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsInitialAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['clients-initial-access'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsInitialAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['clients-initial-access']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['clients-initial-access']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmClientsInitialAccessMutationOptions<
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

export function getDeleteRealmClientsInitialAccessIdMutationKey() {
  return ['{realm}', '/{realm}/clients-initial-access/{id}', 'DELETE'] as const
}

export function getDeleteRealmClientsInitialAccessIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients-initial-access']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients-initial-access']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['clients-initial-access']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['clients-initial-access']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['clients-initial-access']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientsInitialAccessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['clients-initial-access'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientsInitialAccessId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients-initial-access']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients-initial-access']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients-initial-access']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['clients-initial-access']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['clients-initial-access']>['delete']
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
    const mutationDefaults = getDeleteRealmClientsInitialAccessIdMutationOptions<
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

export function getRealmClientsId1ProtocolMappersModelsId2QueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id1}/protocol-mappers/models/{id2}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientsId1ProtocolMappersModelsId2QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsId1ProtocolMappersModelsId2QueryKey>
  >({
    queryKey: getRealmClientsId1ProtocolMappersModelsId2QueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['protocol-mappers'].models(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsId1ProtocolMappersModelsId2<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsId1ProtocolMappersModelsId2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsId1ProtocolMappersModelsId2QueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmClientsId1ProtocolMappersModelsId2MutationKey() {
  return ['{realm}', '/{realm}/clients/{id1}/protocol-mappers/models/{id2}', 'PUT'] as const
}

export function getPutRealmClientsId1ProtocolMappersModelsId2MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmClientsId1ProtocolMappersModelsId2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['protocol-mappers'].models(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmClientsId1ProtocolMappersModelsId2<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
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
    const mutationDefaults = getPutRealmClientsId1ProtocolMappersModelsId2MutationOptions<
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

export function getDeleteRealmClientsId1ProtocolMappersModelsId2MutationKey() {
  return ['{realm}', '/{realm}/clients/{id1}/protocol-mappers/models/{id2}', 'DELETE'] as const
}

export function getDeleteRealmClientsId1ProtocolMappersModelsId2MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientsId1ProtocolMappersModelsId2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['protocol-mappers'].models(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientsId1ProtocolMappersModelsId2<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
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
    const mutationDefaults = getDeleteRealmClientsId1ProtocolMappersModelsId2MutationOptions<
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

export function getRealmClientsIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}', params, params2] as const
}

export function getRealmClientsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdQueryKey>
  >({
    queryKey: getRealmClientsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmClientsIdMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}', 'PUT'] as const
}

export function getPutRealmClientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['clients']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmClientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).clients(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['clients']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRealmClientsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteRealmClientsIdMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}', 'DELETE'] as const
}

export function getDeleteRealmClientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).clients(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRealmClientsIdMutationOptions<TError, TOnMutateResult>(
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

export function getRealmClientsIdCertificatesAttrQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/certificates/{attr}', params, params2, params3] as const
}

export function getRealmClientsIdCertificatesAttrQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdCertificatesAttrQueryKey>
  >({
    queryKey: getRealmClientsIdCertificatesAttrQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .certificates(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdCertificatesAttr<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdCertificatesAttrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdCertificatesAttrQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientsIdCertificatesAttrDownloadMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/certificates/{attr}/download', 'POST'] as const
}

export function getPostRealmClientsIdCertificatesAttrDownloadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['download']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['certificates']
          >['download']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['download']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['download']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdCertificatesAttrDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .certificates(params3)
        .download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdCertificatesAttrDownload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['download']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['certificates']
                >['download']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['certificates']
              >['download']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['certificates']
              >['download']['post']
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
    const mutationDefaults = getPostRealmClientsIdCertificatesAttrDownloadMutationOptions<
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

export function getPostRealmClientsIdCertificatesAttrGenerateMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/certificates/{attr}/generate', 'POST'] as const
}

export function getPostRealmClientsIdCertificatesAttrGenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['generate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['certificates']
          >['generate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['generate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['generate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdCertificatesAttrGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .certificates(params3)
        .generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdCertificatesAttrGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['generate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['certificates']
                >['generate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['certificates']
              >['generate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['certificates']
              >['generate']['post']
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
    const mutationDefaults = getPostRealmClientsIdCertificatesAttrGenerateMutationOptions<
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

export function getPostRealmClientsIdCertificatesAttrGenerateAndDownloadMutationKey() {
  return [
    '{realm}',
    '/{realm}/clients/{id}/certificates/{attr}/generate-and-download',
    'POST',
  ] as const
}

export function getPostRealmClientsIdCertificatesAttrGenerateAndDownloadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['generate-and-download']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['certificates']
          >['generate-and-download']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['generate-and-download']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['generate-and-download']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdCertificatesAttrGenerateAndDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .certificates(params3)
        ['generate-and-download'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdCertificatesAttrGenerateAndDownload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['generate-and-download']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['certificates']
                >['generate-and-download']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['certificates']
              >['generate-and-download']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['certificates']
              >['generate-and-download']['post']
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
      getPostRealmClientsIdCertificatesAttrGenerateAndDownloadMutationOptions<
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

export function getPostRealmClientsIdCertificatesAttrUploadMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/certificates/{attr}/upload', 'POST'] as const
}

export function getPostRealmClientsIdCertificatesAttrUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['upload']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['certificates']
          >['upload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['upload']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['upload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdCertificatesAttrUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .certificates(params3)
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdCertificatesAttrUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['upload']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['certificates']
                >['upload']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['certificates']
              >['upload']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['certificates']
              >['upload']['post']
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
    const mutationDefaults = getPostRealmClientsIdCertificatesAttrUploadMutationOptions<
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

export function getPostRealmClientsIdCertificatesAttrUploadCertificateMutationKey() {
  return [
    '{realm}',
    '/{realm}/clients/{id}/certificates/{attr}/upload-certificate',
    'POST',
  ] as const
}

export function getPostRealmClientsIdCertificatesAttrUploadCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['upload-certificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['certificates']
          >['upload-certificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['upload-certificate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['upload-certificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdCertificatesAttrUploadCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .certificates(params3)
        ['upload-certificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdCertificatesAttrUploadCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['certificates']
        >['upload-certificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['certificates']
                >['upload-certificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['certificates']
              >['upload-certificate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['certificates']
              >['upload-certificate']['post']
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
    const mutationDefaults = getPostRealmClientsIdCertificatesAttrUploadCertificateMutationOptions<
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

export function getRealmClientsIdClientSecretQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/client-secret', params, params2] as const
}

export function getRealmClientsIdClientSecretQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdClientSecretQueryKey>
  >({
    queryKey: getRealmClientsIdClientSecretQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['client-secret'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdClientSecret<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdClientSecretQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdClientSecretQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientsIdClientSecretMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/client-secret', 'POST'] as const
}

export function getPostRealmClientsIdClientSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['client-secret']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['client-secret']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdClientSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['client-secret'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdClientSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['client-secret']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['client-secret']['post']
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
    const mutationDefaults = getPostRealmClientsIdClientSecretMutationOptions<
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

export function getRealmClientsIdDefaultClientScopesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/default-client-scopes', params, params2] as const
}

export function getRealmClientsIdDefaultClientScopesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdDefaultClientScopesQueryKey>
  >({
    queryKey: getRealmClientsIdDefaultClientScopesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['default-client-scopes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdDefaultClientScopes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdDefaultClientScopesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdDefaultClientScopesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmClientsIdDefaultClientScopesClientScopeIdMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/default-client-scopes/{clientScopeId}', 'PUT'] as const
}

export function getPutRealmClientsIdDefaultClientScopesClientScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmClientsIdDefaultClientScopesClientScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['default-client-scopes'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmClientsIdDefaultClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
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
    const mutationDefaults = getPutRealmClientsIdDefaultClientScopesClientScopeIdMutationOptions<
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

export function getDeleteRealmClientsIdDefaultClientScopesClientScopeIdMutationKey() {
  return [
    '{realm}',
    '/{realm}/clients/{id}/default-client-scopes/{clientScopeId}',
    'DELETE',
  ] as const
}

export function getDeleteRealmClientsIdDefaultClientScopesClientScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientsIdDefaultClientScopesClientScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['default-client-scopes'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientsIdDefaultClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']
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
    const mutationDefaults = getDeleteRealmClientsIdDefaultClientScopesClientScopeIdMutationOptions<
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

export function getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['clients']
    >['evaluate-scopes']['generate-example-access-token']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/evaluate-scopes/generate-example-access-token',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['evaluate-scopes']['generate-example-access-token']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['evaluate-scopes']['generate-example-access-token']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['clients']
    >['evaluate-scopes']['generate-example-access-token']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['clients']
          >['evaluate-scopes']['generate-example-access-token']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryKey>
  >({
    queryKey: getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['evaluate-scopes']['generate-example-access-token'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdEvaluateScopesGenerateExampleAccessToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['evaluate-scopes']['generate-example-access-token']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['evaluate-scopes']['generate-example-access-token']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['clients']
                >['evaluate-scopes']['generate-example-access-token']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['clients']
      >['evaluate-scopes']['generate-example-access-token']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdEvaluateScopesProtocolMappersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['protocol-mappers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/evaluate-scopes/protocol-mappers',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRealmClientsIdEvaluateScopesProtocolMappersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['evaluate-scopes']['protocol-mappers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['evaluate-scopes']['protocol-mappers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['protocol-mappers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['clients']
          >['evaluate-scopes']['protocol-mappers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdEvaluateScopesProtocolMappersQueryKey>
  >({
    queryKey: getRealmClientsIdEvaluateScopesProtocolMappersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['evaluate-scopes']['protocol-mappers'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdEvaluateScopesProtocolMappers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['evaluate-scopes']['protocol-mappers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['evaluate-scopes']['protocol-mappers']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['clients']
                >['evaluate-scopes']['protocol-mappers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdEvaluateScopesProtocolMappersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['protocol-mappers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdEvaluateScopesProtocolMappersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
    >['granted']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/evaluate-scopes/scope-mappings/{roleContainerId}/granted',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
        >['granted']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
        >['granted']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
    >['granted']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
          >['granted']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryKey>
  >({
    queryKey: getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['evaluate-scopes']['scope-mappings'](params3)
        .granted.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGranted<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
        >['granted']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
        >['granted']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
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
                    ReturnType<typeof client>['clients']
                  >['evaluate-scopes']['scope-mappings']
                >['granted']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
      >['granted']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
    >['not-granted']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/evaluate-scopes/scope-mappings/{roleContainerId}/not-granted',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
        >['not-granted']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
        >['not-granted']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
    >['not-granted']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
          >['not-granted']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryKey>
  >({
    queryKey: getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['evaluate-scopes']['scope-mappings'](params3)
        ['not-granted'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGranted<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
        >['not-granted']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
        >['not-granted']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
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
                    ReturnType<typeof client>['clients']
                  >['evaluate-scopes']['scope-mappings']
                >['not-granted']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
      >['not-granted']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdInstallationProvidersProviderIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/installation/providers/{providerId}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientsIdInstallationProvidersProviderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdInstallationProvidersProviderIdQueryKey>
  >({
    queryKey: getRealmClientsIdInstallationProvidersProviderIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .installation.providers(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdInstallationProvidersProviderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdInstallationProvidersProviderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdInstallationProvidersProviderIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdManagementPermissionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/management/permissions', params, params2] as const
}

export function getRealmClientsIdManagementPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdManagementPermissionsQueryKey>
  >({
    queryKey: getRealmClientsIdManagementPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdManagementPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdManagementPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdManagementPermissionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmClientsIdManagementPermissionsMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/management/permissions', 'PUT'] as const
}

export function getPutRealmClientsIdManagementPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmClientsIdManagementPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmClientsIdManagementPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['put']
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
    const mutationDefaults = getPutRealmClientsIdManagementPermissionsMutationOptions<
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

export function getPostRealmClientsIdNodesMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/nodes', 'POST'] as const
}

export function getPostRealmClientsIdNodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['clients']>['nodes']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['nodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).clients(params2).nodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['clients']>['nodes']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['nodes']['post']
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
    const mutationDefaults = getPostRealmClientsIdNodesMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteRealmClientsIdNodesNodeMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/nodes/{node}', 'DELETE'] as const
}

export function getDeleteRealmClientsIdNodesNodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['nodes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientsIdNodesNodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .nodes(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientsIdNodesNode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['nodes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']>['delete']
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
    const mutationDefaults = getDeleteRealmClientsIdNodesNodeMutationOptions<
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

export function getRealmClientsIdOfflineSessionCountQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/offline-session-count', params, params2] as const
}

export function getRealmClientsIdOfflineSessionCountQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdOfflineSessionCountQueryKey>
  >({
    queryKey: getRealmClientsIdOfflineSessionCountQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['offline-session-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdOfflineSessionCount<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdOfflineSessionCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdOfflineSessionCountQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdOfflineSessionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/clients/{id}/offline-sessions', params, params2, keyArgs] as const
}

export function getRealmClientsIdOfflineSessionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdOfflineSessionsQueryKey>
  >({
    queryKey: getRealmClientsIdOfflineSessionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['offline-sessions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdOfflineSessions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdOfflineSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdOfflineSessionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdOptionalClientScopesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/optional-client-scopes', params, params2] as const
}

export function getRealmClientsIdOptionalClientScopesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdOptionalClientScopesQueryKey>
  >({
    queryKey: getRealmClientsIdOptionalClientScopesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['optional-client-scopes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdOptionalClientScopes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdOptionalClientScopesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdOptionalClientScopesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmClientsIdOptionalClientScopesClientScopeIdMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/optional-client-scopes/{clientScopeId}', 'PUT'] as const
}

export function getPutRealmClientsIdOptionalClientScopesClientScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmClientsIdOptionalClientScopesClientScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['optional-client-scopes'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmClientsIdOptionalClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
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
    const mutationDefaults = getPutRealmClientsIdOptionalClientScopesClientScopeIdMutationOptions<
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

export function getDeleteRealmClientsIdOptionalClientScopesClientScopeIdMutationKey() {
  return [
    '{realm}',
    '/{realm}/clients/{id}/optional-client-scopes/{clientScopeId}',
    'DELETE',
  ] as const
}

export function getDeleteRealmClientsIdOptionalClientScopesClientScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientsIdOptionalClientScopesClientScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['optional-client-scopes'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientsIdOptionalClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']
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
      getDeleteRealmClientsIdOptionalClientScopesClientScopeIdMutationOptions<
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

export function getPostRealmClientsIdProtocolMappersAddModelsMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/protocol-mappers/add-models', 'POST'] as const
}

export function getPostRealmClientsIdProtocolMappersAddModelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['add-models']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['add-models']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['add-models']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['add-models']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdProtocolMappersAddModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['protocol-mappers']['add-models'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdProtocolMappersAddModels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['add-models']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['clients']
                >['protocol-mappers']['add-models']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['clients']
              >['protocol-mappers']['add-models']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['clients']
              >['protocol-mappers']['add-models']['post']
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
    const mutationDefaults = getPostRealmClientsIdProtocolMappersAddModelsMutationOptions<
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

export function getRealmClientsIdProtocolMappersModelsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/protocol-mappers/models', params, params2] as const
}

export function getRealmClientsIdProtocolMappersModelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdProtocolMappersModelsQueryKey>
  >({
    queryKey: getRealmClientsIdProtocolMappersModelsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['protocol-mappers'].models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdProtocolMappersModels<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['clients']
                >['protocol-mappers']['models']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdProtocolMappersModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdProtocolMappersModelsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientsIdProtocolMappersModelsMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/protocol-mappers/models', 'POST'] as const
}

export function getPostRealmClientsIdProtocolMappersModelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdProtocolMappersModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['protocol-mappers'].models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdProtocolMappersModels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['clients']
                >['protocol-mappers']['models']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['post']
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
    const mutationDefaults = getPostRealmClientsIdProtocolMappersModelsMutationOptions<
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

export function getRealmClientsIdProtocolMappersProtocolProtocolQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/protocol-mappers/protocol/{protocol}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientsIdProtocolMappersProtocolProtocolQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdProtocolMappersProtocolProtocolQueryKey>
  >({
    queryKey: getRealmClientsIdProtocolMappersProtocolProtocolQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['protocol-mappers'].protocol(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdProtocolMappersProtocolProtocol<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdProtocolMappersProtocolProtocolQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdProtocolMappersProtocolProtocolQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientsIdPushRevocationMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/push-revocation', 'POST'] as const
}

export function getPostRealmClientsIdPushRevocationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['push-revocation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['push-revocation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['push-revocation']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['push-revocation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdPushRevocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['push-revocation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdPushRevocation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['push-revocation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['push-revocation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['push-revocation']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['push-revocation']['post']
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
    const mutationDefaults = getPostRealmClientsIdPushRevocationMutationOptions<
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

export function getPostRealmClientsIdRegistrationAccessTokenMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/registration-access-token', 'POST'] as const
}

export function getPostRealmClientsIdRegistrationAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['registration-access-token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['registration-access-token']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['registration-access-token']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['registration-access-token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdRegistrationAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['registration-access-token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdRegistrationAccessToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['registration-access-token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['clients']
                >['registration-access-token']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['registration-access-token']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['registration-access-token']['post']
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
    const mutationDefaults = getPostRealmClientsIdRegistrationAccessTokenMutationOptions<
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

export function getRealmClientsIdRolesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/clients/{id}/roles', params, params2, keyArgs] as const
}

export function getRealmClientsIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdRolesQueryKey>
  >({
    queryKey: getRealmClientsIdRolesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdRolesQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientsIdRolesMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/roles', 'POST'] as const
}

export function getPostRealmClientsIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).clients(params2).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['roles']['post']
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
    const mutationDefaults = getPostRealmClientsIdRolesMutationOptions<TError, TOnMutateResult>(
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

export function getRealmClientsIdRolesRoleNameQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/roles/{role-name}', params, params2, params3] as const
}

export function getRealmClientsIdRolesRoleNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdRolesRoleNameQueryKey>
  >({
    queryKey: getRealmClientsIdRolesRoleNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdRolesRoleName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdRolesRoleNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdRolesRoleNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmClientsIdRolesRoleNameMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/roles/{role-name}', 'PUT'] as const
}

export function getPutRealmClientsIdRolesRoleNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmClientsIdRolesRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmClientsIdRolesRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['put']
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
    const mutationDefaults = getPutRealmClientsIdRolesRoleNameMutationOptions<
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

export function getDeleteRealmClientsIdRolesRoleNameMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/roles/{role-name}', 'DELETE'] as const
}

export function getDeleteRealmClientsIdRolesRoleNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientsIdRolesRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientsIdRolesRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['delete']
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
    const mutationDefaults = getDeleteRealmClientsIdRolesRoleNameMutationOptions<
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

export function getRealmClientsIdRolesRoleNameCompositesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/composites',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientsIdRolesRoleNameCompositesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdRolesRoleNameCompositesQueryKey>
  >({
    queryKey: getRealmClientsIdRolesRoleNameCompositesQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .composites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdRolesRoleNameComposites<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['roles']
                >['composites']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdRolesRoleNameCompositesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdRolesRoleNameCompositesQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientsIdRolesRoleNameCompositesMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/roles/{role-name}/composites', 'POST'] as const
}

export function getPostRealmClientsIdRolesRoleNameCompositesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['roles']
          >['composites']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdRolesRoleNameCompositesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .composites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdRolesRoleNameComposites<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['roles']
                >['composites']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['roles']
              >['composites']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['roles']
              >['composites']['post']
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
    const mutationDefaults = getPostRealmClientsIdRolesRoleNameCompositesMutationOptions<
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

export function getDeleteRealmClientsIdRolesRoleNameCompositesMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/roles/{role-name}/composites', 'DELETE'] as const
}

export function getDeleteRealmClientsIdRolesRoleNameCompositesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['composites']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['roles']
          >['composites']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['composites']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['composites']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientsIdRolesRoleNameCompositesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .composites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientsIdRolesRoleNameComposites<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['composites']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['roles']
                >['composites']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['roles']
              >['composites']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['roles']
              >['composites']['delete']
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
    const mutationDefaults = getDeleteRealmClientsIdRolesRoleNameCompositesMutationOptions<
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

export function getRealmClientsIdRolesRoleNameCompositesClientsClientQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/composites/clients/{client}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getRealmClientsIdRolesRoleNameCompositesClientsClientQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['roles']
          >['composites']['clients']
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
            ReturnType<ReturnType<typeof client>['clients']>['roles']
          >['composites']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['clients']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['clients']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['clients']>['roles']
            >['composites']['clients']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdRolesRoleNameCompositesClientsClientQueryKey>
  >({
    queryKey: getRealmClientsIdRolesRoleNameCompositesClientsClientQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .composites.clients(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdRolesRoleNameCompositesClientsClient<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['roles']
          >['composites']['clients']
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
            ReturnType<ReturnType<typeof client>['clients']>['roles']
          >['composites']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['clients']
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
                    ReturnType<ReturnType<typeof client>['clients']>['roles']
                  >['composites']['clients']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdRolesRoleNameCompositesClientsClientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['composites']['clients']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdRolesRoleNameCompositesClientsClientQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdRolesRoleNameCompositesRealmQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/composites/realm',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientsIdRolesRoleNameCompositesRealmQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['composites']['realm']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['composites']['realm']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['roles']
    >['composites']['realm']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['roles']
          >['composites']['realm']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdRolesRoleNameCompositesRealmQueryKey>
  >({
    queryKey: getRealmClientsIdRolesRoleNameCompositesRealmQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .composites.realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdRolesRoleNameCompositesRealm<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['composites']['realm']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['composites']['realm']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['roles']
                >['composites']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdRolesRoleNameCompositesRealmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['roles']
      >['composites']['realm']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdRolesRoleNameCompositesRealmQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdRolesRoleNameGroupsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/groups',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRealmClientsIdRolesRoleNameGroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdRolesRoleNameGroupsQueryKey>
  >({
    queryKey: getRealmClientsIdRolesRoleNameGroupsQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdRolesRoleNameGroups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['roles']
                >['groups']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdRolesRoleNameGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdRolesRoleNameGroupsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdRolesRoleNameManagementPermissionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/management/permissions',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientsIdRolesRoleNameManagementPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['management']['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['management']['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['roles']
    >['management']['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['roles']
          >['management']['permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdRolesRoleNameManagementPermissionsQueryKey>
  >({
    queryKey: getRealmClientsIdRolesRoleNameManagementPermissionsQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdRolesRoleNameManagementPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['management']['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['management']['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['roles']
                >['management']['permissions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdRolesRoleNameManagementPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['roles']
      >['management']['permissions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdRolesRoleNameManagementPermissionsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmClientsIdRolesRoleNameManagementPermissionsMutationKey() {
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/management/permissions',
    'PUT',
  ] as const
}

export function getPutRealmClientsIdRolesRoleNameManagementPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['management']['permissions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['roles']
          >['management']['permissions']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['management']['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['management']['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmClientsIdRolesRoleNameManagementPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmClientsIdRolesRoleNameManagementPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['roles']
        >['management']['permissions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['roles']
                >['management']['permissions']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['roles']
              >['management']['permissions']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['roles']
              >['management']['permissions']['put']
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
    const mutationDefaults = getPutRealmClientsIdRolesRoleNameManagementPermissionsMutationOptions<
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

export function getRealmClientsIdRolesRoleNameUsersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/users',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRealmClientsIdRolesRoleNameUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdRolesRoleNameUsersQueryKey>
  >({
    queryKey: getRealmClientsIdRolesRoleNameUsersQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        .roles(params3)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdRolesRoleNameUsers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['roles']
                >['users']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdRolesRoleNameUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdRolesRoleNameUsersQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdScopeMappingsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/scope-mappings', params, params2] as const
}

export function getRealmClientsIdScopeMappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdScopeMappingsQueryKey>
  >({
    queryKey: getRealmClientsIdScopeMappingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdScopeMappings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdScopeMappingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdScopeMappingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdScopeMappingsClientsClientQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/clients/{client}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientsIdScopeMappingsClientsClientQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdScopeMappingsClientsClientQueryKey>
  >({
    queryKey: getRealmClientsIdScopeMappingsClientsClientQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].clients(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdScopeMappingsClientsClient<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdScopeMappingsClientsClientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdScopeMappingsClientsClientQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientsIdScopeMappingsClientsClientMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/scope-mappings/clients/{client}', 'POST'] as const
}

export function getPostRealmClientsIdScopeMappingsClientsClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdScopeMappingsClientsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].clients(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdScopeMappingsClientsClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
              >['post']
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
    const mutationDefaults = getPostRealmClientsIdScopeMappingsClientsClientMutationOptions<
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

export function getDeleteRealmClientsIdScopeMappingsClientsClientMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/scope-mappings/clients/{client}', 'DELETE'] as const
}

export function getDeleteRealmClientsIdScopeMappingsClientsClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientsIdScopeMappingsClientsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].clients(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientsIdScopeMappingsClientsClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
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
    const mutationDefaults = getDeleteRealmClientsIdScopeMappingsClientsClientMutationOptions<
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

export function getRealmClientsIdScopeMappingsClientsClientAvailableQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/clients/{client}/available',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientsIdScopeMappingsClientsClientAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
    >['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
          >['available']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdScopeMappingsClientsClientAvailableQueryKey>
  >({
    queryKey: getRealmClientsIdScopeMappingsClientsClientAvailableQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].clients(params3)
        .available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdScopeMappingsClientsClientAvailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
                >['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdScopeMappingsClientsClientAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
      >['available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdScopeMappingsClientsClientAvailableQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdScopeMappingsClientsClientCompositeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/clients/{client}/composite',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmClientsIdScopeMappingsClientsClientCompositeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
    >['composite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
          >['composite']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdScopeMappingsClientsClientCompositeQueryKey>
  >({
    queryKey: getRealmClientsIdScopeMappingsClientsClientCompositeQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].clients(params3)
        .composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdScopeMappingsClientsClientComposite<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
        >['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
                >['composite']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdScopeMappingsClientsClientCompositeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
      >['composite']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdScopeMappingsClientsClientCompositeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdScopeMappingsRealmQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/scope-mappings/realm', params, params2] as const
}

export function getRealmClientsIdScopeMappingsRealmQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdScopeMappingsRealmQueryKey>
  >({
    queryKey: getRealmClientsIdScopeMappingsRealmQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdScopeMappingsRealm<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdScopeMappingsRealmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdScopeMappingsRealmQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmClientsIdScopeMappingsRealmMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/scope-mappings/realm', 'POST'] as const
}

export function getPostRealmClientsIdScopeMappingsRealmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmClientsIdScopeMappingsRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].realm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmClientsIdScopeMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['post']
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
    const mutationDefaults = getPostRealmClientsIdScopeMappingsRealmMutationOptions<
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

export function getDeleteRealmClientsIdScopeMappingsRealmMutationKey() {
  return ['{realm}', '/{realm}/clients/{id}/scope-mappings/realm', 'DELETE'] as const
}

export function getDeleteRealmClientsIdScopeMappingsRealmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmClientsIdScopeMappingsRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].realm.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmClientsIdScopeMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['clients']
                >['scope-mappings']['realm']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['delete']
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
    const mutationDefaults = getDeleteRealmClientsIdScopeMappingsRealmMutationOptions<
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

export function getRealmClientsIdScopeMappingsRealmAvailableQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/realm/available',
    params,
    params2,
  ] as const
}

export function getRealmClientsIdScopeMappingsRealmAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['scope-mappings']['realm']['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['scope-mappings']['realm']['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['clients']
          >['scope-mappings']['realm']['available']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdScopeMappingsRealmAvailableQueryKey>
  >({
    queryKey: getRealmClientsIdScopeMappingsRealmAvailableQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].realm.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdScopeMappingsRealmAvailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['scope-mappings']['realm']['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['scope-mappings']['realm']['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['clients']
                >['scope-mappings']['realm']['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdScopeMappingsRealmAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['clients']
      >['scope-mappings']['realm']['available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdScopeMappingsRealmAvailableQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdScopeMappingsRealmCompositeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/realm/composite',
    params,
    params2,
  ] as const
}

export function getRealmClientsIdScopeMappingsRealmCompositeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['scope-mappings']['realm']['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['scope-mappings']['realm']['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['composite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['clients']
          >['scope-mappings']['realm']['composite']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdScopeMappingsRealmCompositeQueryKey>
  >({
    queryKey: getRealmClientsIdScopeMappingsRealmCompositeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['scope-mappings'].realm.composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdScopeMappingsRealmComposite<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['scope-mappings']['realm']['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['clients']
        >['scope-mappings']['realm']['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['clients']
                >['scope-mappings']['realm']['composite']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdScopeMappingsRealmCompositeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['clients']
      >['scope-mappings']['realm']['composite']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdScopeMappingsRealmCompositeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdServiceAccountUserQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/service-account-user', params, params2] as const
}

export function getRealmClientsIdServiceAccountUserQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdServiceAccountUserQueryKey>
  >({
    queryKey: getRealmClientsIdServiceAccountUserQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['service-account-user'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdServiceAccountUser<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdServiceAccountUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdServiceAccountUserQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdSessionCountQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/session-count', params, params2] as const
}

export function getRealmClientsIdSessionCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdSessionCountQueryKey>
  >({
    queryKey: getRealmClientsIdSessionCountQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['session-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdSessionCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdSessionCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdSessionCountQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdTestNodesAvailableQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
) {
  return ['{realm}', '/{realm}/clients/{id}/test-nodes-available', params, params2] as const
}

export function getRealmClientsIdTestNodesAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdTestNodesAvailableQueryKey>
  >({
    queryKey: getRealmClientsIdTestNodesAvailableQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['test-nodes-available'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdTestNodesAvailable<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdTestNodesAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdTestNodesAvailableQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmClientsIdUserSessionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/clients/{id}/user-sessions', params, params2, keyArgs] as const
}

export function getRealmClientsIdUserSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['clients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmClientsIdUserSessionsQueryKey>
  >({
    queryKey: getRealmClientsIdUserSessionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .clients(params2)
        ['user-sessions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmClientsIdUserSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['clients']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmClientsIdUserSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmClientsIdUserSessionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmComponentsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['components']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/components', params, keyArgs] as const
}

export function getRealmComponentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['components']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['components']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['components']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmComponentsQueryKey>
  >({
    queryKey: getRealmComponentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).components.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmComponents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['components']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['components']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmComponentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['components']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmComponentsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRealmComponentsMutationKey() {
  return ['{realm}', '/{realm}/components', 'POST'] as const
}

export function getPostRealmComponentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['components']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['components']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['components']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['components']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmComponentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).components.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmComponents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['components']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['components']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['components']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['components']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmComponentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmComponentsIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['components']>[0],
) {
  return ['{realm}', '/{realm}/components/{id}', params, params2] as const
}

export function getRealmComponentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['components']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['components']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmComponentsIdQueryKey>
  >({
    queryKey: getRealmComponentsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .components(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmComponentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['components']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmComponentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['components']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmComponentsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmComponentsIdMutationKey() {
  return ['{realm}', '/{realm}/components/{id}', 'PUT'] as const
}

export function getPutRealmComponentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['components']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['components']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['components']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmComponentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).components(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmComponentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['components']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['components']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['components']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRealmComponentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteRealmComponentsIdMutationKey() {
  return ['{realm}', '/{realm}/components/{id}', 'DELETE'] as const
}

export function getDeleteRealmComponentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['components']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['components']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['components']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmComponentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).components(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmComponentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['components']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['components']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['components']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRealmComponentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getRealmComponentsIdSubComponentTypesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['components']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/components/{id}/sub-component-types',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRealmComponentsIdSubComponentTypesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['components']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmComponentsIdSubComponentTypesQueryKey>
  >({
    queryKey: getRealmComponentsIdSubComponentTypesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .components(params2)
        ['sub-component-types'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmComponentsIdSubComponentTypes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['components']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmComponentsIdSubComponentTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmComponentsIdSubComponentTypesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmCredentialRegistratorsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/credential-registrators', params] as const
}

export function getRealmCredentialRegistratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['credential-registrators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['credential-registrators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['credential-registrators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['credential-registrators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmCredentialRegistratorsQueryKey>
  >({
    queryKey: getRealmCredentialRegistratorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['credential-registrators'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmCredentialRegistrators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['credential-registrators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['credential-registrators']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['credential-registrators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmCredentialRegistratorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['credential-registrators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmCredentialRegistratorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmDefaultDefaultClientScopesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/default-default-client-scopes', params] as const
}

export function getRealmDefaultDefaultClientScopesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['default-default-client-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['default-default-client-scopes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['default-default-client-scopes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['default-default-client-scopes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmDefaultDefaultClientScopesQueryKey>
  >({
    queryKey: getRealmDefaultDefaultClientScopesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['default-default-client-scopes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmDefaultDefaultClientScopes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['default-default-client-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['default-default-client-scopes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['default-default-client-scopes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmDefaultDefaultClientScopesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['default-default-client-scopes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmDefaultDefaultClientScopesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmDefaultDefaultClientScopesClientScopeIdMutationKey() {
  return ['{realm}', '/{realm}/default-default-client-scopes/{clientScopeId}', 'PUT'] as const
}

export function getPutRealmDefaultDefaultClientScopesClientScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['default-default-client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmDefaultDefaultClientScopesClientScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['default-default-client-scopes'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmDefaultDefaultClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['default-default-client-scopes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['put']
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
    const mutationDefaults = getPutRealmDefaultDefaultClientScopesClientScopeIdMutationOptions<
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

export function getDeleteRealmDefaultDefaultClientScopesClientScopeIdMutationKey() {
  return ['{realm}', '/{realm}/default-default-client-scopes/{clientScopeId}', 'DELETE'] as const
}

export function getDeleteRealmDefaultDefaultClientScopesClientScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['default-default-client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmDefaultDefaultClientScopesClientScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['default-default-client-scopes'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmDefaultDefaultClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['default-default-client-scopes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['delete']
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
    const mutationDefaults = getDeleteRealmDefaultDefaultClientScopesClientScopeIdMutationOptions<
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

export function getRealmDefaultGroupsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/default-groups', params] as const
}

export function getRealmDefaultGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['default-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['default-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['default-groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['default-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmDefaultGroupsQueryKey>
  >({
    queryKey: getRealmDefaultGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['default-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmDefaultGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['default-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['default-groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['default-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmDefaultGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['default-groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmDefaultGroupsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmDefaultGroupsGroupIdMutationKey() {
  return ['{realm}', '/{realm}/default-groups/{groupId}', 'PUT'] as const
}

export function getPutRealmDefaultGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['default-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['default-groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['default-groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['default-groups']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['default-groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmDefaultGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['default-groups'](params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmDefaultGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['default-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['default-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['default-groups']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['default-groups']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['default-groups']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRealmDefaultGroupsGroupIdMutationOptions<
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

export function getDeleteRealmDefaultGroupsGroupIdMutationKey() {
  return ['{realm}', '/{realm}/default-groups/{groupId}', 'DELETE'] as const
}

export function getDeleteRealmDefaultGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['default-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['default-groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['default-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['default-groups']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['default-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmDefaultGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['default-groups'](params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmDefaultGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['default-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['default-groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['default-groups']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['default-groups']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['default-groups']>['delete']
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
    const mutationDefaults = getDeleteRealmDefaultGroupsGroupIdMutationOptions<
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

export function getRealmDefaultOptionalClientScopesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/default-optional-client-scopes', params] as const
}

export function getRealmDefaultOptionalClientScopesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['default-optional-client-scopes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['default-optional-client-scopes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmDefaultOptionalClientScopesQueryKey>
  >({
    queryKey: getRealmDefaultOptionalClientScopesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['default-optional-client-scopes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmDefaultOptionalClientScopes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['default-optional-client-scopes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmDefaultOptionalClientScopesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['default-optional-client-scopes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmDefaultOptionalClientScopesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmDefaultOptionalClientScopesClientScopeIdMutationKey() {
  return ['{realm}', '/{realm}/default-optional-client-scopes/{clientScopeId}', 'PUT'] as const
}

export function getPutRealmDefaultOptionalClientScopesClientScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['default-optional-client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmDefaultOptionalClientScopesClientScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['default-optional-client-scopes'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmDefaultOptionalClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['default-optional-client-scopes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['put']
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
    const mutationDefaults = getPutRealmDefaultOptionalClientScopesClientScopeIdMutationOptions<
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

export function getDeleteRealmDefaultOptionalClientScopesClientScopeIdMutationKey() {
  return ['{realm}', '/{realm}/default-optional-client-scopes/{clientScopeId}', 'DELETE'] as const
}

export function getDeleteRealmDefaultOptionalClientScopesClientScopeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['default-optional-client-scopes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmDefaultOptionalClientScopesClientScopeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['default-optional-client-scopes'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmDefaultOptionalClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['default-optional-client-scopes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['delete']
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
    const mutationDefaults = getDeleteRealmDefaultOptionalClientScopesClientScopeIdMutationOptions<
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

export function getRealmEventsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/events', params, keyArgs] as const
}

export function getRealmEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmEventsQueryKey>
  >({
    queryKey: getRealmEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmEventsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteRealmEventsMutationKey() {
  return ['{realm}', '/{realm}/events', 'DELETE'] as const
}

export function getDeleteRealmEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['events']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['events']['delete']>[0]
      options?: Parameters<ReturnType<typeof client>['events']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).events.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['delete']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['events']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['events']['delete']>[0]
            options?: Parameters<ReturnType<typeof client>['events']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRealmEventsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmEventsConfigQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/events/config', params] as const
}

export function getRealmEventsConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['events']['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['events']['config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['events']['config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmEventsConfigQueryKey>
  >({
    queryKey: getRealmEventsConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).events.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmEventsConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['events']['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['config']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['events']['config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmEventsConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['events']['config']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmEventsConfigQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutRealmEventsConfigMutationKey() {
  return ['{realm}', '/{realm}/events/config', 'PUT'] as const
}

export function getPutRealmEventsConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['events']['config']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['events']['config']['put']>[0]
      options?: Parameters<ReturnType<typeof client>['events']['config']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmEventsConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).events.config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmEventsConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['config']['put']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['events']['config']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['events']['config']['put']>[0]
            options?: Parameters<ReturnType<typeof client>['events']['config']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRealmEventsConfigMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmGroupByPathPathQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['group-by-path']>[0],
) {
  return ['{realm}', '/{realm}/group-by-path/{path}', params, params2] as const
}

export function getRealmGroupByPathPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['group-by-path']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupByPathPathQueryKey>
  >({
    queryKey: getRealmGroupByPathPathQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['group-by-path'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupByPathPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['group-by-path']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupByPathPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupByPathPathQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmGroupsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/groups', params, keyArgs] as const
}

export function getRealmGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsQueryKey>
  >({
    queryKey: getRealmGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmGroupsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRealmGroupsMutationKey() {
  return ['{realm}', '/{realm}/groups', 'POST'] as const
}

export function getPostRealmGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmGroups<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['groups']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmGroupsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmGroupsCountQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['groups']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/groups/count', params, keyArgs] as const
}

export function getRealmGroupsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['groups']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['groups']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsCountQueryKey>
  >({
    queryKey: getRealmGroupsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).groups.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['groups']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['groups']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmGroupsCountQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRealmGroupsIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return ['{realm}', '/{realm}/groups/{id}', params, params2] as const
}

export function getRealmGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsIdQueryKey>
  >({
    queryKey: getRealmGroupsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmGroupsIdMutationKey() {
  return ['{realm}', '/{realm}/groups/{id}', 'PUT'] as const
}

export function getPutRealmGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['groups']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).groups(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['groups']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRealmGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteRealmGroupsIdMutationKey() {
  return ['{realm}', '/{realm}/groups/{id}', 'DELETE'] as const
}

export function getDeleteRealmGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).groups(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRealmGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmGroupsIdChildrenMutationKey() {
  return ['{realm}', '/{realm}/groups/{id}/children', 'POST'] as const
}

export function getPostRealmGroupsIdChildrenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['children']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['children']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['groups']>['children']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['children']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmGroupsIdChildrenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).groups(params2).children.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmGroupsIdChildren<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['children']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['groups']>['children']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['groups']>['children']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['children']['post']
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
    const mutationDefaults = getPostRealmGroupsIdChildrenMutationOptions<TError, TOnMutateResult>(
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

export function getRealmGroupsIdManagementPermissionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return ['{realm}', '/{realm}/groups/{id}/management/permissions', params, params2] as const
}

export function getRealmGroupsIdManagementPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsIdManagementPermissionsQueryKey>
  >({
    queryKey: getRealmGroupsIdManagementPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsIdManagementPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsIdManagementPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupsIdManagementPermissionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmGroupsIdManagementPermissionsMutationKey() {
  return ['{realm}', '/{realm}/groups/{id}/management/permissions', 'PUT'] as const
}

export function getPutRealmGroupsIdManagementPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmGroupsIdManagementPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmGroupsIdManagementPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['put']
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
    const mutationDefaults = getPutRealmGroupsIdManagementPermissionsMutationOptions<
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

export function getRealmGroupsIdMembersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/groups/{id}/members', params, params2, keyArgs] as const
}

export function getRealmGroupsIdMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsIdMembersQueryKey>
  >({
    queryKey: getRealmGroupsIdMembersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsIdMembersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupsIdMembersQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmGroupsIdRoleMappingsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return ['{realm}', '/{realm}/groups/{id}/role-mappings', params, params2] as const
}

export function getRealmGroupsIdRoleMappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsIdRoleMappingsQueryKey>
  >({
    queryKey: getRealmGroupsIdRoleMappingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsIdRoleMappings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsIdRoleMappingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupsIdRoleMappingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmGroupsIdRoleMappingsClientsClientQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/role-mappings/clients/{client}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmGroupsIdRoleMappingsClientsClientQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsIdRoleMappingsClientsClientQueryKey>
  >({
    queryKey: getRealmGroupsIdRoleMappingsClientsClientQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].clients(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsIdRoleMappingsClientsClient<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsIdRoleMappingsClientsClientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupsIdRoleMappingsClientsClientQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmGroupsIdRoleMappingsClientsClientMutationKey() {
  return ['{realm}', '/{realm}/groups/{id}/role-mappings/clients/{client}', 'POST'] as const
}

export function getPostRealmGroupsIdRoleMappingsClientsClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmGroupsIdRoleMappingsClientsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].clients(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmGroupsIdRoleMappingsClientsClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
              >['post']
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
    const mutationDefaults = getPostRealmGroupsIdRoleMappingsClientsClientMutationOptions<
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

export function getDeleteRealmGroupsIdRoleMappingsClientsClientMutationKey() {
  return ['{realm}', '/{realm}/groups/{id}/role-mappings/clients/{client}', 'DELETE'] as const
}

export function getDeleteRealmGroupsIdRoleMappingsClientsClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmGroupsIdRoleMappingsClientsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].clients(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmGroupsIdRoleMappingsClientsClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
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
    const mutationDefaults = getDeleteRealmGroupsIdRoleMappingsClientsClientMutationOptions<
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

export function getRealmGroupsIdRoleMappingsClientsClientAvailableQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/role-mappings/clients/{client}/available',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmGroupsIdRoleMappingsClientsClientAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
    >['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
          >['available']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsIdRoleMappingsClientsClientAvailableQueryKey>
  >({
    queryKey: getRealmGroupsIdRoleMappingsClientsClientAvailableQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].clients(params3)
        .available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsIdRoleMappingsClientsClientAvailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
                >['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsIdRoleMappingsClientsClientAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
      >['available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupsIdRoleMappingsClientsClientAvailableQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmGroupsIdRoleMappingsClientsClientCompositeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/role-mappings/clients/{client}/composite',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmGroupsIdRoleMappingsClientsClientCompositeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
    >['composite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
          >['composite']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsIdRoleMappingsClientsClientCompositeQueryKey>
  >({
    queryKey: getRealmGroupsIdRoleMappingsClientsClientCompositeQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].clients(params3)
        .composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsIdRoleMappingsClientsClientComposite<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
        >['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
                >['composite']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsIdRoleMappingsClientsClientCompositeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
      >['composite']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupsIdRoleMappingsClientsClientCompositeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmGroupsIdRoleMappingsRealmQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return ['{realm}', '/{realm}/groups/{id}/role-mappings/realm', params, params2] as const
}

export function getRealmGroupsIdRoleMappingsRealmQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsIdRoleMappingsRealmQueryKey>
  >({
    queryKey: getRealmGroupsIdRoleMappingsRealmQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsIdRoleMappingsRealm<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsIdRoleMappingsRealmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupsIdRoleMappingsRealmQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmGroupsIdRoleMappingsRealmMutationKey() {
  return ['{realm}', '/{realm}/groups/{id}/role-mappings/realm', 'POST'] as const
}

export function getPostRealmGroupsIdRoleMappingsRealmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmGroupsIdRoleMappingsRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].realm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmGroupsIdRoleMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['post']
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
    const mutationDefaults = getPostRealmGroupsIdRoleMappingsRealmMutationOptions<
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

export function getDeleteRealmGroupsIdRoleMappingsRealmMutationKey() {
  return ['{realm}', '/{realm}/groups/{id}/role-mappings/realm', 'DELETE'] as const
}

export function getDeleteRealmGroupsIdRoleMappingsRealmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmGroupsIdRoleMappingsRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].realm.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmGroupsIdRoleMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['delete']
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
    const mutationDefaults = getDeleteRealmGroupsIdRoleMappingsRealmMutationOptions<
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

export function getRealmGroupsIdRoleMappingsRealmAvailableQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return ['{realm}', '/{realm}/groups/{id}/role-mappings/realm/available', params, params2] as const
}

export function getRealmGroupsIdRoleMappingsRealmAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['groups']
        >['role-mappings']['realm']['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['groups']
        >['role-mappings']['realm']['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['groups']
          >['role-mappings']['realm']['available']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsIdRoleMappingsRealmAvailableQueryKey>
  >({
    queryKey: getRealmGroupsIdRoleMappingsRealmAvailableQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].realm.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsIdRoleMappingsRealmAvailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['groups']
        >['role-mappings']['realm']['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['groups']
        >['role-mappings']['realm']['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['groups']
                >['role-mappings']['realm']['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsIdRoleMappingsRealmAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupsIdRoleMappingsRealmAvailableQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmGroupsIdRoleMappingsRealmCompositeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
) {
  return ['{realm}', '/{realm}/groups/{id}/role-mappings/realm/composite', params, params2] as const
}

export function getRealmGroupsIdRoleMappingsRealmCompositeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['groups']
        >['role-mappings']['realm']['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['groups']
        >['role-mappings']['realm']['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['composite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['groups']
          >['role-mappings']['realm']['composite']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmGroupsIdRoleMappingsRealmCompositeQueryKey>
  >({
    queryKey: getRealmGroupsIdRoleMappingsRealmCompositeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .groups(params2)
        ['role-mappings'].realm.composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmGroupsIdRoleMappingsRealmComposite<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['groups']
        >['role-mappings']['realm']['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['groups']
        >['role-mappings']['realm']['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['groups']
                >['role-mappings']['realm']['composite']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmGroupsIdRoleMappingsRealmCompositeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['composite']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmGroupsIdRoleMappingsRealmCompositeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmIdentityProviderImportConfigMutationKey() {
  return ['{realm}', '/{realm}/identity-provider/import-config', 'POST'] as const
}

export function getPostRealmIdentityProviderImportConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['identity-provider']['import-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['identity-provider']['import-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['identity-provider']['import-config']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client>['identity-provider']['import-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmIdentityProviderImportConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['identity-provider']['import-config'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmIdentityProviderImportConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['identity-provider']['import-config']['post']>
    >['error'],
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
            Awaited<
              ReturnType<ReturnType<typeof client>['identity-provider']['import-config']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client>['identity-provider']['import-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client>['identity-provider']['import-config']['post']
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
    const mutationDefaults = getPostRealmIdentityProviderImportConfigMutationOptions<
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

export function getRealmIdentityProviderInstancesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/identity-provider/instances', params] as const
}

export function getRealmIdentityProviderInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['identity-provider']['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['identity-provider']['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['identity-provider']['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmIdentityProviderInstancesQueryKey>
  >({
    queryKey: getRealmIdentityProviderInstancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['identity-provider'].instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmIdentityProviderInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['identity-provider']['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['identity-provider']['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmIdentityProviderInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['identity-provider']['instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmIdentityProviderInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmIdentityProviderInstancesMutationKey() {
  return ['{realm}', '/{realm}/identity-provider/instances', 'POST'] as const
}

export function getPostRealmIdentityProviderInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['identity-provider']['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['identity-provider']['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['identity-provider']['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmIdentityProviderInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['identity-provider'].instances.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmIdentityProviderInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']['post']>
    >['error'],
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
            Awaited<
              ReturnType<ReturnType<typeof client>['identity-provider']['instances']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['identity-provider']['instances']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client>['identity-provider']['instances']['post']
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
    const mutationDefaults = getPostRealmIdentityProviderInstancesMutationOptions<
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

export function getRealmIdentityProviderInstancesAliasQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
) {
  return ['{realm}', '/{realm}/identity-provider/instances/{alias}', params, params2] as const
}

export function getRealmIdentityProviderInstancesAliasQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmIdentityProviderInstancesAliasQueryKey>
  >({
    queryKey: getRealmIdentityProviderInstancesAliasQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmIdentityProviderInstancesAlias<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmIdentityProviderInstancesAliasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmIdentityProviderInstancesAliasQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmIdentityProviderInstancesAliasMutationKey() {
  return ['{realm}', '/{realm}/identity-provider/instances/{alias}', 'PUT'] as const
}

export function getPutRealmIdentityProviderInstancesAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmIdentityProviderInstancesAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmIdentityProviderInstancesAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['put']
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
    const mutationDefaults = getPutRealmIdentityProviderInstancesAliasMutationOptions<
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

export function getDeleteRealmIdentityProviderInstancesAliasMutationKey() {
  return ['{realm}', '/{realm}/identity-provider/instances/{alias}', 'DELETE'] as const
}

export function getDeleteRealmIdentityProviderInstancesAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmIdentityProviderInstancesAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmIdentityProviderInstancesAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['delete']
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
    const mutationDefaults = getDeleteRealmIdentityProviderInstancesAliasMutationOptions<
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

export function getRealmIdentityProviderInstancesAliasExportQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/export',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRealmIdentityProviderInstancesAliasExportQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmIdentityProviderInstancesAliasExportQueryKey>
  >({
    queryKey: getRealmIdentityProviderInstancesAliasExportQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmIdentityProviderInstancesAliasExport<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['identity-provider']['instances']
                >['export']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmIdentityProviderInstancesAliasExportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmIdentityProviderInstancesAliasExportQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmIdentityProviderInstancesAliasManagementPermissionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
) {
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/management/permissions',
    params,
    params2,
  ] as const
}

export function getRealmIdentityProviderInstancesAliasManagementPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['management']['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['management']['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['identity-provider']['instances']
    >['management']['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['identity-provider']['instances']
          >['management']['permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmIdentityProviderInstancesAliasManagementPermissionsQueryKey>
  >({
    queryKey: getRealmIdentityProviderInstancesAliasManagementPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmIdentityProviderInstancesAliasManagementPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['management']['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['management']['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['identity-provider']['instances']
                >['management']['permissions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmIdentityProviderInstancesAliasManagementPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['identity-provider']['instances']
      >['management']['permissions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmIdentityProviderInstancesAliasManagementPermissionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmIdentityProviderInstancesAliasManagementPermissionsMutationKey() {
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/management/permissions',
    'PUT',
  ] as const
}

export function getPutRealmIdentityProviderInstancesAliasManagementPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['management']['permissions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['identity-provider']['instances']
          >['management']['permissions']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['management']['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['management']['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmIdentityProviderInstancesAliasManagementPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmIdentityProviderInstancesAliasManagementPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['management']['permissions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['identity-provider']['instances']
                >['management']['permissions']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['identity-provider']['instances']
              >['management']['permissions']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['identity-provider']['instances']
              >['management']['permissions']['put']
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
      getPutRealmIdentityProviderInstancesAliasManagementPermissionsMutationOptions<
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

export function getRealmIdentityProviderInstancesAliasMapperTypesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
) {
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/mapper-types',
    params,
    params2,
  ] as const
}

export function getRealmIdentityProviderInstancesAliasMapperTypesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['mapper-types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['mapper-types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mapper-types']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['identity-provider']['instances']
          >['mapper-types']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmIdentityProviderInstancesAliasMapperTypesQueryKey>
  >({
    queryKey: getRealmIdentityProviderInstancesAliasMapperTypesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        ['mapper-types'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmIdentityProviderInstancesAliasMapperTypes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['mapper-types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['identity-provider']['instances']
        >['mapper-types']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['identity-provider']['instances']
                >['mapper-types']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmIdentityProviderInstancesAliasMapperTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mapper-types']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmIdentityProviderInstancesAliasMapperTypesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmIdentityProviderInstancesAliasMappersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
) {
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/mappers',
    params,
    params2,
  ] as const
}

export function getRealmIdentityProviderInstancesAliasMappersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmIdentityProviderInstancesAliasMappersQueryKey>
  >({
    queryKey: getRealmIdentityProviderInstancesAliasMappersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .mappers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmIdentityProviderInstancesAliasMappers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['identity-provider']['instances']
                >['mappers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmIdentityProviderInstancesAliasMappersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmIdentityProviderInstancesAliasMappersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmIdentityProviderInstancesAliasMappersMutationKey() {
  return ['{realm}', '/{realm}/identity-provider/instances/{alias}/mappers', 'POST'] as const
}

export function getPostRealmIdentityProviderInstancesAliasMappersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmIdentityProviderInstancesAliasMappersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .mappers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmIdentityProviderInstancesAliasMappers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['identity-provider']['instances']
                >['mappers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['identity-provider']['instances']
              >['mappers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['identity-provider']['instances']
              >['mappers']['post']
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
    const mutationDefaults = getPostRealmIdentityProviderInstancesAliasMappersMutationOptions<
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

export function getRealmIdentityProviderInstancesAliasMappersIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/mappers/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmIdentityProviderInstancesAliasMappersIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmIdentityProviderInstancesAliasMappersIdQueryKey>
  >({
    queryKey: getRealmIdentityProviderInstancesAliasMappersIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .mappers(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmIdentityProviderInstancesAliasMappersId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmIdentityProviderInstancesAliasMappersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmIdentityProviderInstancesAliasMappersIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmIdentityProviderInstancesAliasMappersIdMutationKey() {
  return ['{realm}', '/{realm}/identity-provider/instances/{alias}/mappers/{id}', 'PUT'] as const
}

export function getPutRealmIdentityProviderInstancesAliasMappersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmIdentityProviderInstancesAliasMappersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .mappers(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmIdentityProviderInstancesAliasMappersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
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
    const mutationDefaults = getPutRealmIdentityProviderInstancesAliasMappersIdMutationOptions<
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

export function getDeleteRealmIdentityProviderInstancesAliasMappersIdMutationKey() {
  return ['{realm}', '/{realm}/identity-provider/instances/{alias}/mappers/{id}', 'DELETE'] as const
}

export function getDeleteRealmIdentityProviderInstancesAliasMappersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmIdentityProviderInstancesAliasMappersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['identity-provider'].instances(params2)
        .mappers(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmIdentityProviderInstancesAliasMappersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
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
    const mutationDefaults = getDeleteRealmIdentityProviderInstancesAliasMappersIdMutationOptions<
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

export function getRealmIdentityProviderProvidersProviderIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['providers']>[0],
) {
  return ['{realm}', '/{realm}/identity-provider/providers/{provider_id}', params, params2] as const
}

export function getRealmIdentityProviderProvidersProviderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['identity-provider']['providers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmIdentityProviderProvidersProviderIdQueryKey>
  >({
    queryKey: getRealmIdentityProviderProvidersProviderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['identity-provider'].providers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmIdentityProviderProvidersProviderId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['identity-provider']['providers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmIdentityProviderProvidersProviderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmIdentityProviderProvidersProviderIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmKeysQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/keys', params] as const
}

export function getRealmKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['keys']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['keys']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRealmKeysQueryKey>
  >({
    queryKey: getRealmKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['keys']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmKeysQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRealmLogoutAllMutationKey() {
  return ['{realm}', '/{realm}/logout-all', 'POST'] as const
}

export function getPostRealmLogoutAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['logout-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['logout-all']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['logout-all']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['logout-all']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmLogoutAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['logout-all'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmLogoutAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['logout-all']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['logout-all']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['logout-all']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['logout-all']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmLogoutAllMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRealmPartialExportMutationKey() {
  return ['{realm}', '/{realm}/partial-export', 'POST'] as const
}

export function getPostRealmPartialExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['partial-export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['partial-export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['partial-export']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['partial-export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmPartialExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['partial-export'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmPartialExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['partial-export']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['partial-export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['partial-export']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['partial-export']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmPartialExportMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRealmPartialImportMutationKey() {
  return ['{realm}', '/{realm}/partialImport', 'POST'] as const
}

export function getPostRealmPartialImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['partialImport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['partialImport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['partialImport']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['partialImport']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmPartialImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).partialImport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmPartialImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['partialImport']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['partialImport']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['partialImport']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['partialImport']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmPartialImportMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRealmPushRevocationMutationKey() {
  return ['{realm}', '/{realm}/push-revocation', 'POST'] as const
}

export function getPostRealmPushRevocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['push-revocation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['push-revocation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['push-revocation']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['push-revocation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmPushRevocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['push-revocation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmPushRevocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['push-revocation']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['push-revocation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['push-revocation']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['push-revocation']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmPushRevocationMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmRolesQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/roles', params, keyArgs] as const
}

export function getRealmRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['roles']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesQueryKey>
  >({
    queryKey: getRealmRolesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['roles']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['roles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmRolesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRealmRolesMutationKey() {
  return ['{realm}', '/{realm}/roles', 'POST'] as const
}

export function getPostRealmRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['roles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['roles']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmRoles<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['roles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['roles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['roles']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['roles']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmRolesMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmRolesByIdRoleIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
) {
  return ['{realm}', '/{realm}/roles-by-id/{role-id}', params, params2] as const
}

export function getRealmRolesByIdRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesByIdRoleIdQueryKey>
  >({
    queryKey: getRealmRolesByIdRoleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['roles-by-id'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesByIdRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesByIdRoleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesByIdRoleIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmRolesByIdRoleIdMutationKey() {
  return ['{realm}', '/{realm}/roles-by-id/{role-id}', 'PUT'] as const
}

export function getPutRealmRolesByIdRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmRolesByIdRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['roles-by-id'](params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmRolesByIdRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRealmRolesByIdRoleIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteRealmRolesByIdRoleIdMutationKey() {
  return ['{realm}', '/{realm}/roles-by-id/{role-id}', 'DELETE'] as const
}

export function getDeleteRealmRolesByIdRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmRolesByIdRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['roles-by-id'](params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmRolesByIdRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRealmRolesByIdRoleIdMutationOptions<TError, TOnMutateResult>(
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

export function getRealmRolesByIdRoleIdCompositesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
) {
  return ['{realm}', '/{realm}/roles-by-id/{role-id}/composites', params, params2] as const
}

export function getRealmRolesByIdRoleIdCompositesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesByIdRoleIdCompositesQueryKey>
  >({
    queryKey: getRealmRolesByIdRoleIdCompositesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['roles-by-id'](params2)
        .composites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesByIdRoleIdComposites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesByIdRoleIdCompositesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesByIdRoleIdCompositesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmRolesByIdRoleIdCompositesMutationKey() {
  return ['{realm}', '/{realm}/roles-by-id/{role-id}/composites', 'POST'] as const
}

export function getPostRealmRolesByIdRoleIdCompositesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmRolesByIdRoleIdCompositesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['roles-by-id'](params2)
        .composites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmRolesByIdRoleIdComposites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['post']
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
    const mutationDefaults = getPostRealmRolesByIdRoleIdCompositesMutationOptions<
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

export function getDeleteRealmRolesByIdRoleIdCompositesMutationKey() {
  return ['{realm}', '/{realm}/roles-by-id/{role-id}/composites', 'DELETE'] as const
}

export function getDeleteRealmRolesByIdRoleIdCompositesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmRolesByIdRoleIdCompositesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['roles-by-id'](params2)
        .composites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmRolesByIdRoleIdComposites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['delete']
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
    const mutationDefaults = getDeleteRealmRolesByIdRoleIdCompositesMutationOptions<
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

export function getRealmRolesByIdRoleIdCompositesClientsClientQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/roles-by-id/{role-id}/composites/clients/{client}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmRolesByIdRoleIdCompositesClientsClientQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesByIdRoleIdCompositesClientsClientQueryKey>
  >({
    queryKey: getRealmRolesByIdRoleIdCompositesClientsClientQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['roles-by-id'](params2)
        .composites.clients(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesByIdRoleIdCompositesClientsClient<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesByIdRoleIdCompositesClientsClientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesByIdRoleIdCompositesClientsClientQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmRolesByIdRoleIdCompositesRealmQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
) {
  return ['{realm}', '/{realm}/roles-by-id/{role-id}/composites/realm', params, params2] as const
}

export function getRealmRolesByIdRoleIdCompositesRealmQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesByIdRoleIdCompositesRealmQueryKey>
  >({
    queryKey: getRealmRolesByIdRoleIdCompositesRealmQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['roles-by-id'](params2)
        .composites.realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesByIdRoleIdCompositesRealm<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesByIdRoleIdCompositesRealmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesByIdRoleIdCompositesRealmQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmRolesByIdRoleIdManagementPermissionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
) {
  return [
    '{realm}',
    '/{realm}/roles-by-id/{role-id}/management/permissions',
    params,
    params2,
  ] as const
}

export function getRealmRolesByIdRoleIdManagementPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesByIdRoleIdManagementPermissionsQueryKey>
  >({
    queryKey: getRealmRolesByIdRoleIdManagementPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['roles-by-id'](params2)
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesByIdRoleIdManagementPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['roles-by-id']
                >['management']['permissions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesByIdRoleIdManagementPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesByIdRoleIdManagementPermissionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmRolesByIdRoleIdManagementPermissionsMutationKey() {
  return ['{realm}', '/{realm}/roles-by-id/{role-id}/management/permissions', 'PUT'] as const
}

export function getPutRealmRolesByIdRoleIdManagementPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles-by-id']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmRolesByIdRoleIdManagementPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['roles-by-id'](params2)
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmRolesByIdRoleIdManagementPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles-by-id']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['roles-by-id']
                >['management']['permissions']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['roles-by-id']
              >['management']['permissions']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['roles-by-id']
              >['management']['permissions']['put']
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
    const mutationDefaults = getPutRealmRolesByIdRoleIdManagementPermissionsMutationOptions<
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

export function getRealmRolesRoleNameQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
) {
  return ['{realm}', '/{realm}/roles/{role-name}', params, params2] as const
}

export function getRealmRolesRoleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesRoleNameQueryKey>
  >({
    queryKey: getRealmRolesRoleNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .roles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesRoleNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesRoleNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmRolesRoleNameMutationKey() {
  return ['{realm}', '/{realm}/roles/{role-name}', 'PUT'] as const
}

export function getPutRealmRolesRoleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['roles']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmRolesRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).roles(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmRolesRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['roles']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRealmRolesRoleNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteRealmRolesRoleNameMutationKey() {
  return ['{realm}', '/{realm}/roles/{role-name}', 'DELETE'] as const
}

export function getDeleteRealmRolesRoleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmRolesRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).roles(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmRolesRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRealmRolesRoleNameMutationOptions<TError, TOnMutateResult>(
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

export function getRealmRolesRoleNameCompositesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
) {
  return ['{realm}', '/{realm}/roles/{role-name}/composites', params, params2] as const
}

export function getRealmRolesRoleNameCompositesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesRoleNameCompositesQueryKey>
  >({
    queryKey: getRealmRolesRoleNameCompositesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .roles(params2)
        .composites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesRoleNameComposites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesRoleNameCompositesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesRoleNameCompositesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmRolesRoleNameCompositesMutationKey() {
  return ['{realm}', '/{realm}/roles/{role-name}/composites', 'POST'] as const
}

export function getPostRealmRolesRoleNameCompositesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmRolesRoleNameCompositesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).roles(params2).composites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmRolesRoleNameComposites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['roles']>['composites']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['roles']>['composites']['post']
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
    const mutationDefaults = getPostRealmRolesRoleNameCompositesMutationOptions<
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

export function getDeleteRealmRolesRoleNameCompositesMutationKey() {
  return ['{realm}', '/{realm}/roles/{role-name}/composites', 'DELETE'] as const
}

export function getDeleteRealmRolesRoleNameCompositesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['roles']>['composites']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmRolesRoleNameCompositesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).roles(params2).composites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmRolesRoleNameComposites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['roles']>['composites']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['roles']>['composites']['delete']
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
    const mutationDefaults = getDeleteRealmRolesRoleNameCompositesMutationOptions<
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

export function getRealmRolesRoleNameCompositesClientsClientQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>[0],
) {
  return [
    '{realm}',
    '/{realm}/roles/{role-name}/composites/clients/{client}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmRolesRoleNameCompositesClientsClientQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesRoleNameCompositesClientsClientQueryKey>
  >({
    queryKey: getRealmRolesRoleNameCompositesClientsClientQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .roles(params2)
        .composites.clients(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesRoleNameCompositesClientsClient<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesRoleNameCompositesClientsClientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesRoleNameCompositesClientsClientQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmRolesRoleNameCompositesRealmQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
) {
  return ['{realm}', '/{realm}/roles/{role-name}/composites/realm', params, params2] as const
}

export function getRealmRolesRoleNameCompositesRealmQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesRoleNameCompositesRealmQueryKey>
  >({
    queryKey: getRealmRolesRoleNameCompositesRealmQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .roles(params2)
        .composites.realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesRoleNameCompositesRealm<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesRoleNameCompositesRealmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesRoleNameCompositesRealmQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmRolesRoleNameGroupsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/roles/{role-name}/groups', params, params2, keyArgs] as const
}

export function getRealmRolesRoleNameGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesRoleNameGroupsQueryKey>
  >({
    queryKey: getRealmRolesRoleNameGroupsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .roles(params2)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesRoleNameGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesRoleNameGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesRoleNameGroupsQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmRolesRoleNameManagementPermissionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
) {
  return ['{realm}', '/{realm}/roles/{role-name}/management/permissions', params, params2] as const
}

export function getRealmRolesRoleNameManagementPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesRoleNameManagementPermissionsQueryKey>
  >({
    queryKey: getRealmRolesRoleNameManagementPermissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .roles(params2)
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesRoleNameManagementPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesRoleNameManagementPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesRoleNameManagementPermissionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmRolesRoleNameManagementPermissionsMutationKey() {
  return ['{realm}', '/{realm}/roles/{role-name}/management/permissions', 'PUT'] as const
}

export function getPutRealmRolesRoleNameManagementPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmRolesRoleNameManagementPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .roles(params2)
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmRolesRoleNameManagementPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['put']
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
    const mutationDefaults = getPutRealmRolesRoleNameManagementPermissionsMutationOptions<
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

export function getRealmRolesRoleNameUsersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/roles/{role-name}/users', params, params2, keyArgs] as const
}

export function getRealmRolesRoleNameUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmRolesRoleNameUsersQueryKey>
  >({
    queryKey: getRealmRolesRoleNameUsersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .roles(params2)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmRolesRoleNameUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['roles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmRolesRoleNameUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmRolesRoleNameUsersQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRealmSessionsSessionMutationKey() {
  return ['{realm}', '/{realm}/sessions/{session}', 'DELETE'] as const
}

export function getDeleteRealmSessionsSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmSessionsSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).sessions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmSessionsSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['sessions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRealmSessionsSessionMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmTestLDAPConnectionMutationKey() {
  return ['{realm}', '/{realm}/testLDAPConnection', 'POST'] as const
}

export function getPostRealmTestLDAPConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testLDAPConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['testLDAPConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['testLDAPConnection']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['testLDAPConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmTestLDAPConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).testLDAPConnection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmTestLDAPConnection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testLDAPConnection']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['testLDAPConnection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['testLDAPConnection']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['testLDAPConnection']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmTestLDAPConnectionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRealmTestSMTPConnectionMutationKey() {
  return ['{realm}', '/{realm}/testSMTPConnection', 'POST'] as const
}

export function getPostRealmTestSMTPConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testSMTPConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['testSMTPConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['testSMTPConnection']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['testSMTPConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmTestSMTPConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).testSMTPConnection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmTestSMTPConnection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testSMTPConnection']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['testSMTPConnection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['testSMTPConnection']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['testSMTPConnection']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmTestSMTPConnectionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmUserStorageIdNameQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['user-storage']>[0],
) {
  return ['{realm}', '/{realm}/user-storage/{id}/name', params, params2] as const
}

export function getRealmUserStorageIdNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['user-storage']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUserStorageIdNameQueryKey>
  >({
    queryKey: getRealmUserStorageIdNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        ['user-storage'](params2)
        .name.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUserStorageIdName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['user-storage']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUserStorageIdNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUserStorageIdNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmUserStorageIdRemoveImportedUsersMutationKey() {
  return ['{realm}', '/{realm}/user-storage/{id}/remove-imported-users', 'POST'] as const
}

export function getPostRealmUserStorageIdRemoveImportedUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['user-storage']>['remove-imported-users']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['user-storage']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['user-storage']>['remove-imported-users']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['user-storage']>['remove-imported-users']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['user-storage']>['remove-imported-users']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUserStorageIdRemoveImportedUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['user-storage'](params2)
        ['remove-imported-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUserStorageIdRemoveImportedUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['user-storage']>['remove-imported-users']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['user-storage']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['user-storage']
                >['remove-imported-users']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['user-storage']>['remove-imported-users']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['user-storage']>['remove-imported-users']['post']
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
    const mutationDefaults = getPostRealmUserStorageIdRemoveImportedUsersMutationOptions<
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

export function getPostRealmUserStorageIdSyncMutationKey() {
  return ['{realm}', '/{realm}/user-storage/{id}/sync', 'POST'] as const
}

export function getPostRealmUserStorageIdSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['sync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['user-storage']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['sync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['user-storage']>['sync']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['user-storage']>['sync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUserStorageIdSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['user-storage'](params2).sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUserStorageIdSync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['sync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['user-storage']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['sync']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['user-storage']>['sync']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['user-storage']>['sync']['post']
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
    const mutationDefaults = getPostRealmUserStorageIdSyncMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmUserStorageIdUnlinkUsersMutationKey() {
  return ['{realm}', '/{realm}/user-storage/{id}/unlink-users', 'POST'] as const
}

export function getPostRealmUserStorageIdUnlinkUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['unlink-users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['user-storage']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['unlink-users']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['user-storage']>['unlink-users']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['user-storage']>['unlink-users']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUserStorageIdUnlinkUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['user-storage'](params2)
        ['unlink-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUserStorageIdUnlinkUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['unlink-users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['user-storage']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['user-storage']>['unlink-users']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['user-storage']>['unlink-users']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['user-storage']>['unlink-users']['post']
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
    const mutationDefaults = getPostRealmUserStorageIdUnlinkUsersMutationOptions<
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

export function getPostRealmUserStorageParentIdMappersIdSyncMutationKey() {
  return ['{realm}', '/{realm}/user-storage/{parentId}/mappers/{id}/sync', 'POST'] as const
}

export function getPostRealmUserStorageParentIdMappersIdSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['mappers']>['sync']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['user-storage']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['user-storage']>['mappers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['user-storage']>['mappers']
          >['sync']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['mappers']>['sync']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['mappers']>['sync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUserStorageParentIdMappersIdSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        ['user-storage'](params2)
        .mappers(params3)
        .sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUserStorageParentIdMappersIdSync<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['mappers']>['sync']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['user-storage']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['user-storage']>['mappers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['user-storage']>['mappers']
                >['sync']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['user-storage']>['mappers']
              >['sync']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['user-storage']>['mappers']
              >['sync']['post']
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
    const mutationDefaults = getPostRealmUserStorageParentIdMappersIdSyncMutationOptions<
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

export function getRealmUsersQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/users', params, keyArgs] as const
}

export function getRealmUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersQueryKey>
  >({
    queryKey: getRealmUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmUsersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostRealmUsersMutationKey() {
  return ['{realm}', '/{realm}/users', 'POST'] as const
}

export function getPostRealmUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['users']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUsers<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['users']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['users']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRealmUsersMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRealmUsersManagementPermissionsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{realm}', '/{realm}/users-management-permissions', params] as const
}

export function getRealmUsersManagementPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['users-management-permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersManagementPermissionsQueryKey>
  >({
    queryKey: getRealmUsersManagementPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['users-management-permissions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersManagementPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersManagementPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['users-management-permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersManagementPermissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmUsersManagementPermissionsMutationKey() {
  return ['{realm}', '/{realm}/users-management-permissions', 'PUT'] as const
}

export function getPutRealmUsersManagementPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['users-management-permissions']['put']>[0]
      options?: Parameters<ReturnType<typeof client>['users-management-permissions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmUsersManagementPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['users-management-permissions'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmUsersManagementPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['put']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['users-management-permissions']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client>['users-management-permissions']['put']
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
    const mutationDefaults = getPutRealmUsersManagementPermissionsMutationOptions<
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

export function getRealmUsersCountQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['users']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/users/count', params, keyArgs] as const
}

export function getRealmUsersCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['users']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['users']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['users']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersCountQueryKey>
  >({
    queryKey: getRealmUsersCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).users.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['users']['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['users']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRealmUsersCountQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRealmUsersIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return ['{realm}', '/{realm}/users/{id}', params, params2] as const
}

export function getRealmUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdQueryKey>
  >({
    queryKey: getRealmUsersIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmUsersIdMutationKey() {
  return ['{realm}', '/{realm}/users/{id}', 'PUT'] as const
}

export function getPutRealmUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['users']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).users(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['users']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRealmUsersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteRealmUsersIdMutationKey() {
  return ['{realm}', '/{realm}/users/{id}', 'DELETE'] as const
}

export function getDeleteRealmUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).users(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRealmUsersIdMutationOptions<TError, TOnMutateResult>(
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

export function getRealmUsersIdConfiguredUserStorageCredentialTypesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/configured-user-storage-credential-types',
    params,
    params2,
  ] as const
}

export function getRealmUsersIdConfiguredUserStorageCredentialTypesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['users']
        >['configured-user-storage-credential-types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['users']
        >['configured-user-storage-credential-types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['users']
    >['configured-user-storage-credential-types']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['users']
          >['configured-user-storage-credential-types']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdConfiguredUserStorageCredentialTypesQueryKey>
  >({
    queryKey: getRealmUsersIdConfiguredUserStorageCredentialTypesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['configured-user-storage-credential-types'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdConfiguredUserStorageCredentialTypes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['users']
        >['configured-user-storage-credential-types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['users']
        >['configured-user-storage-credential-types']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['users']
                >['configured-user-storage-credential-types']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdConfiguredUserStorageCredentialTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['users']
      >['configured-user-storage-credential-types']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdConfiguredUserStorageCredentialTypesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmUsersIdConsentsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return ['{realm}', '/{realm}/users/{id}/consents', params, params2] as const
}

export function getRealmUsersIdConsentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdConsentsQueryKey>
  >({
    queryKey: getRealmUsersIdConsentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        .consents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdConsents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdConsentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdConsentsQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRealmUsersIdConsentsClientMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/consents/{client}', 'DELETE'] as const
}

export function getDeleteRealmUsersIdConsentsClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['consents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmUsersIdConsentsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        .consents(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmUsersIdConsentsClient<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['users']>['consents']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']>['delete']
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
    const mutationDefaults = getDeleteRealmUsersIdConsentsClientMutationOptions<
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

export function getRealmUsersIdCredentialsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return ['{realm}', '/{realm}/users/{id}/credentials', params, params2] as const
}

export function getRealmUsersIdCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdCredentialsQueryKey>
  >({
    queryKey: getRealmUsersIdCredentialsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        .credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdCredentialsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdCredentialsQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRealmUsersIdCredentialsCredentialIdMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/credentials/{credentialId}', 'DELETE'] as const
}

export function getDeleteRealmUsersIdCredentialsCredentialIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmUsersIdCredentialsCredentialIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        .credentials(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmUsersIdCredentialsCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['delete']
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
    const mutationDefaults = getDeleteRealmUsersIdCredentialsCredentialIdMutationOptions<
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

export function getPostRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdMutationKey() {
  return [
    '{realm}',
    '/{realm}/users/{id}/credentials/{credentialId}/moveAfter/{newPreviousCredentialId}',
    'POST',
  ] as const
}

export function getPostRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['moveAfter']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['moveAfter']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['moveAfter']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['moveAfter']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['moveAfter']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        .credentials(params3)
        .moveAfter(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['moveAfter']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['moveAfter']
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
                    ReturnType<ReturnType<typeof client>['users']>['credentials']
                  >['moveAfter']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['credentials']
                >['moveAfter']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['credentials']
                >['moveAfter']
              >['post']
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
      getPostRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdMutationOptions<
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

export function getPostRealmUsersIdCredentialsCredentialIdMoveToFirstMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/credentials/{credentialId}/moveToFirst', 'POST'] as const
}

export function getPostRealmUsersIdCredentialsCredentialIdMoveToFirstMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['credentials']
        >['moveToFirst']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['users']>['credentials']
          >['moveToFirst']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['credentials']
        >['moveToFirst']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['credentials']
        >['moveToFirst']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUsersIdCredentialsCredentialIdMoveToFirstMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        .credentials(params3)
        .moveToFirst.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUsersIdCredentialsCredentialIdMoveToFirst<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['credentials']
        >['moveToFirst']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['credentials']
                >['moveToFirst']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['credentials']
              >['moveToFirst']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['credentials']
              >['moveToFirst']['post']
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
    const mutationDefaults = getPostRealmUsersIdCredentialsCredentialIdMoveToFirstMutationOptions<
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

export function getPutRealmUsersIdCredentialsCredentialIdUserLabelMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/credentials/{credentialId}/userLabel', 'PUT'] as const
}

export function getPutRealmUsersIdCredentialsCredentialIdUserLabelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['credentials']
        >['userLabel']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['users']>['credentials']
          >['userLabel']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['credentials']
        >['userLabel']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['credentials']
        >['userLabel']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmUsersIdCredentialsCredentialIdUserLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        .credentials(params3)
        .userLabel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmUsersIdCredentialsCredentialIdUserLabel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['credentials']
        >['userLabel']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['credentials']
                >['userLabel']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['credentials']
              >['userLabel']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['credentials']
              >['userLabel']['put']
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
    const mutationDefaults = getPutRealmUsersIdCredentialsCredentialIdUserLabelMutationOptions<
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

export function getPutRealmUsersIdDisableCredentialTypesMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/disable-credential-types', 'PUT'] as const
}

export function getPutRealmUsersIdDisableCredentialTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['disable-credential-types']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['disable-credential-types']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['disable-credential-types']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['disable-credential-types']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmUsersIdDisableCredentialTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['disable-credential-types'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmUsersIdDisableCredentialTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['disable-credential-types']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['disable-credential-types']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['disable-credential-types']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['disable-credential-types']['put']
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
    const mutationDefaults = getPutRealmUsersIdDisableCredentialTypesMutationOptions<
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

export function getPutRealmUsersIdExecuteActionsEmailMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/execute-actions-email', 'PUT'] as const
}

export function getPutRealmUsersIdExecuteActionsEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['execute-actions-email']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['execute-actions-email']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['execute-actions-email']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['execute-actions-email']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmUsersIdExecuteActionsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['execute-actions-email'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmUsersIdExecuteActionsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['execute-actions-email']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['execute-actions-email']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['execute-actions-email']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['execute-actions-email']['put']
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
    const mutationDefaults = getPutRealmUsersIdExecuteActionsEmailMutationOptions<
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

export function getRealmUsersIdFederatedIdentityQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return ['{realm}', '/{realm}/users/{id}/federated-identity', params, params2] as const
}

export function getRealmUsersIdFederatedIdentityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdFederatedIdentityQueryKey>
  >({
    queryKey: getRealmUsersIdFederatedIdentityQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['federated-identity'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdFederatedIdentity<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdFederatedIdentityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdFederatedIdentityQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmUsersIdFederatedIdentityProviderMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/federated-identity/{provider}', 'POST'] as const
}

export function getPostRealmUsersIdFederatedIdentityProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUsersIdFederatedIdentityProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['federated-identity'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUsersIdFederatedIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['users']>['federated-identity']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['federated-identity']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['federated-identity']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['federated-identity']
              >['post']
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
    const mutationDefaults = getPostRealmUsersIdFederatedIdentityProviderMutationOptions<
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

export function getDeleteRealmUsersIdFederatedIdentityProviderMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/federated-identity/{provider}', 'DELETE'] as const
}

export function getDeleteRealmUsersIdFederatedIdentityProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmUsersIdFederatedIdentityProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['federated-identity'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmUsersIdFederatedIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['users']>['federated-identity']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['federated-identity']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['federated-identity']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['federated-identity']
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
    const mutationDefaults = getDeleteRealmUsersIdFederatedIdentityProviderMutationOptions<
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

export function getRealmUsersIdGroupsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/users/{id}/groups', params, params2, keyArgs] as const
}

export function getRealmUsersIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdGroupsQueryKey>
  >({
    queryKey: getRealmUsersIdGroupsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdGroupsQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmUsersIdGroupsCountQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/users/{id}/groups/count', params, params2, keyArgs] as const
}

export function getRealmUsersIdGroupsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdGroupsCountQueryKey>
  >({
    queryKey: getRealmUsersIdGroupsCountQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        .groups.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdGroupsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdGroupsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdGroupsCountQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmUsersIdGroupsGroupIdMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/groups/{groupId}', 'PUT'] as const
}

export function getPutRealmUsersIdGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmUsersIdGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).users(params2).groups(params3).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmUsersIdGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['put']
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
    const mutationDefaults = getPutRealmUsersIdGroupsGroupIdMutationOptions<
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

export function getDeleteRealmUsersIdGroupsGroupIdMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/groups/{groupId}', 'DELETE'] as const
}

export function getDeleteRealmUsersIdGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmUsersIdGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        .groups(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmUsersIdGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['delete']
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
    const mutationDefaults = getDeleteRealmUsersIdGroupsGroupIdMutationOptions<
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

export function getPostRealmUsersIdImpersonationMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/impersonation', 'POST'] as const
}

export function getPostRealmUsersIdImpersonationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['impersonation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['impersonation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['users']>['impersonation']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['impersonation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUsersIdImpersonationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).users(params2).impersonation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUsersIdImpersonation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['impersonation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['impersonation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['impersonation']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['impersonation']['post']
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
    const mutationDefaults = getPostRealmUsersIdImpersonationMutationOptions<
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

export function getPostRealmUsersIdLogoutMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/logout', 'POST'] as const
}

export function getPostRealmUsersIdLogoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['logout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['logout']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['users']>['logout']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['logout']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUsersIdLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).users(params2).logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUsersIdLogout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['logout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['logout']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['users']>['logout']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['logout']['post']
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
    const mutationDefaults = getPostRealmUsersIdLogoutMutationOptions<TError, TOnMutateResult>(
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

export function getRealmUsersIdOfflineSessionsClientIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>[0],
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/offline-sessions/{clientId}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmUsersIdOfflineSessionsClientIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdOfflineSessionsClientIdQueryKey>
  >({
    queryKey: getRealmUsersIdOfflineSessionsClientIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['offline-sessions'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdOfflineSessionsClientId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['offline-sessions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdOfflineSessionsClientIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdOfflineSessionsClientIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmUsersIdResetPasswordMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/reset-password', 'PUT'] as const
}

export function getPutRealmUsersIdResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['reset-password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['reset-password']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['users']>['reset-password']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['reset-password']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmUsersIdResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['reset-password'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmUsersIdResetPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['reset-password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['reset-password']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['reset-password']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['reset-password']['put']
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
    const mutationDefaults = getPutRealmUsersIdResetPasswordMutationOptions<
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

export function getRealmUsersIdRoleMappingsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return ['{realm}', '/{realm}/users/{id}/role-mappings', params, params2] as const
}

export function getRealmUsersIdRoleMappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdRoleMappingsQueryKey>
  >({
    queryKey: getRealmUsersIdRoleMappingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdRoleMappings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdRoleMappingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdRoleMappingsQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRealmUsersIdRoleMappingsClientsClientQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/role-mappings/clients/{client}',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmUsersIdRoleMappingsClientsClientQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdRoleMappingsClientsClientQueryKey>
  >({
    queryKey: getRealmUsersIdRoleMappingsClientsClientQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].clients(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdRoleMappingsClientsClient<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdRoleMappingsClientsClientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdRoleMappingsClientsClientQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmUsersIdRoleMappingsClientsClientMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/role-mappings/clients/{client}', 'POST'] as const
}

export function getPostRealmUsersIdRoleMappingsClientsClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUsersIdRoleMappingsClientsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].clients(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUsersIdRoleMappingsClientsClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
              >['post']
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
    const mutationDefaults = getPostRealmUsersIdRoleMappingsClientsClientMutationOptions<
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

export function getDeleteRealmUsersIdRoleMappingsClientsClientMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/role-mappings/clients/{client}', 'DELETE'] as const
}

export function getDeleteRealmUsersIdRoleMappingsClientsClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmUsersIdRoleMappingsClientsClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].clients(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmUsersIdRoleMappingsClientsClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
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
    const mutationDefaults = getDeleteRealmUsersIdRoleMappingsClientsClientMutationOptions<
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

export function getRealmUsersIdRoleMappingsClientsClientAvailableQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/role-mappings/clients/{client}/available',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmUsersIdRoleMappingsClientsClientAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
    >['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
          >['available']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdRoleMappingsClientsClientAvailableQueryKey>
  >({
    queryKey: getRealmUsersIdRoleMappingsClientsClientAvailableQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].clients(params3)
        .available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdRoleMappingsClientsClientAvailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
                >['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdRoleMappingsClientsClientAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
      >['available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdRoleMappingsClientsClientAvailableQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmUsersIdRoleMappingsClientsClientCompositeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/role-mappings/clients/{client}/composite',
    params,
    params2,
    params3,
  ] as const
}

export function getRealmUsersIdRoleMappingsClientsClientCompositeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
    >['composite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
          >['composite']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdRoleMappingsClientsClientCompositeQueryKey>
  >({
    queryKey: getRealmUsersIdRoleMappingsClientsClientCompositeQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].clients(params3)
        .composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdRoleMappingsClientsClientComposite<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
        >['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
                >['composite']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdRoleMappingsClientsClientCompositeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
      >['composite']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdRoleMappingsClientsClientCompositeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmUsersIdRoleMappingsRealmQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return ['{realm}', '/{realm}/users/{id}/role-mappings/realm', params, params2] as const
}

export function getRealmUsersIdRoleMappingsRealmQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdRoleMappingsRealmQueryKey>
  >({
    queryKey: getRealmUsersIdRoleMappingsRealmQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdRoleMappingsRealm<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdRoleMappingsRealmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdRoleMappingsRealmQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostRealmUsersIdRoleMappingsRealmMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/role-mappings/realm', 'POST'] as const
}

export function getPostRealmUsersIdRoleMappingsRealmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRealmUsersIdRoleMappingsRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].realm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRealmUsersIdRoleMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['post']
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
    const mutationDefaults = getPostRealmUsersIdRoleMappingsRealmMutationOptions<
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

export function getDeleteRealmUsersIdRoleMappingsRealmMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/role-mappings/realm', 'DELETE'] as const
}

export function getDeleteRealmUsersIdRoleMappingsRealmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRealmUsersIdRoleMappingsRealmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].realm.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRealmUsersIdRoleMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['delete']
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
    const mutationDefaults = getDeleteRealmUsersIdRoleMappingsRealmMutationOptions<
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

export function getRealmUsersIdRoleMappingsRealmAvailableQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return ['{realm}', '/{realm}/users/{id}/role-mappings/realm/available', params, params2] as const
}

export function getRealmUsersIdRoleMappingsRealmAvailableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['available']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['users']
          >['role-mappings']['realm']['available']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdRoleMappingsRealmAvailableQueryKey>
  >({
    queryKey: getRealmUsersIdRoleMappingsRealmAvailableQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].realm.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdRoleMappingsRealmAvailable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['available']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['available']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['users']
                >['role-mappings']['realm']['available']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdRoleMappingsRealmAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['available']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdRoleMappingsRealmAvailableQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRealmUsersIdRoleMappingsRealmCompositeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return ['{realm}', '/{realm}/users/{id}/role-mappings/realm/composite', params, params2] as const
}

export function getRealmUsersIdRoleMappingsRealmCompositeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['composite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['users']
          >['role-mappings']['realm']['composite']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdRoleMappingsRealmCompositeQueryKey>
  >({
    queryKey: getRealmUsersIdRoleMappingsRealmCompositeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['role-mappings'].realm.composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdRoleMappingsRealmComposite<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['composite']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['composite']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['users']
                >['role-mappings']['realm']['composite']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdRoleMappingsRealmCompositeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['composite']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdRoleMappingsRealmCompositeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutRealmUsersIdSendVerifyEmailMutationKey() {
  return ['{realm}', '/{realm}/users/{id}/send-verify-email', 'PUT'] as const
}

export function getPutRealmUsersIdSendVerifyEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['send-verify-email']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['send-verify-email']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['send-verify-email']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['send-verify-email']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRealmUsersIdSendVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .users(params2)
        ['send-verify-email'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRealmUsersIdSendVerifyEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['send-verify-email']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['send-verify-email']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['send-verify-email']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['send-verify-email']['put']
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
    const mutationDefaults = getPutRealmUsersIdSendVerifyEmailMutationOptions<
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

export function getRealmUsersIdSessionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
) {
  return ['{realm}', '/{realm}/users/{id}/sessions', params, params2] as const
}

export function getRealmUsersIdSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRealmUsersIdSessionsQueryKey>
  >({
    queryKey: getRealmUsersIdSessionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .users(params2)
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRealmUsersIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['users']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRealmUsersIdSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRealmUsersIdSessionsQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}
