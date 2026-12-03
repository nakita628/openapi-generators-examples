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

export function getIdKey() {
  return ['{id}'] as const
}

export function getRealmKey() {
  return ['{realm}'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function usePostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
          TError,
          { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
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
  const mutationDefaults = getPostIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdNameQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{id}', '/{id}/name', toValue(params)] as const
}

export function getIdNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['name']['get']>[0],
) {
  return {
    queryKey: computed(() => getIdNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIdName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['name']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['name']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['name']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['name']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIdNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['name']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIdNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).name.get({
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

export function getRealmQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{realm}', '/{realm}', toValue(params)] as const
}

export function getRealmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealm<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getRealmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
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

export function getPutRealmMutationKey() {
  return ['{realm}', '/{realm}', 'PUT'] as const
}

export function getPutRealmMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealm<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['put']>[0]
            options?: Parameters<ReturnType<typeof client>['put']>[1]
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
  const mutationDefaults = getPutRealmMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRealmMutationKey() {
  return ['{realm}', '/{realm}', 'DELETE'] as const
}

export function getDeleteRealmMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealm<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmAdminEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['admin-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/admin-events', toValue(params), keyArgs] as const
}

export function getRealmAdminEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['admin-events']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmAdminEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['admin-events'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAdminEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['admin-events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['admin-events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['admin-events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['admin-events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAdminEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['admin-events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAdminEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['admin-events'].get({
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

export function getDeleteRealmAdminEventsMutationKey() {
  return ['{realm}', '/{realm}/admin-events', 'DELETE'] as const
}

export function getDeleteRealmAdminEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['admin-events']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['admin-events'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmAdminEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['admin-events']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmAdminEventsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['attack-detection'][
        'brute-force'
      ].users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmAttackDetectionBruteForceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmAttackDetectionBruteForceUsersMutationOptions<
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

export function getRealmAttackDetectionBruteForceUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['attack-detection']['brute-force']['users']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/attack-detection/brute-force/users/{userId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmAttackDetectionBruteForceUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['attack-detection']['brute-force']['users']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmAttackDetectionBruteForceUsersUserIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['attack-detection']['brute-force'].users(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAttackDetectionBruteForceUsersUserId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['attack-detection']['brute-force']['users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmAttackDetectionBruteForceUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['attack-detection']['brute-force']['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmAttackDetectionBruteForceUsersUserIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['attack-detection']['brute-force'].users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['attack-detection']['brute-force']['users']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['attack-detection']['brute-force'].users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmAttackDetectionBruteForceUsersUserId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['attack-detection']['brute-force']['users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmAttackDetectionBruteForceUsersUserIdMutationOptions<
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

export function getRealmAuthenticationAuthenticatorProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/authentication/authenticator-providers', toValue(params)] as const
}

export function getRealmAuthenticationAuthenticatorProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<
    ReturnType<typeof client>['authentication']['authenticator-providers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationAuthenticatorProvidersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).authentication[
        'authenticator-providers'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationAuthenticatorProviders<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['authenticator-providers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationAuthenticatorProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['authentication']['authenticator-providers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationAuthenticatorProvidersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).authentication[
          'authenticator-providers'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmAuthenticationClientAuthenticatorProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/authentication/client-authenticator-providers',
    toValue(params),
  ] as const
}

export function getRealmAuthenticationClientAuthenticatorProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<
    ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationClientAuthenticatorProvidersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).authentication[
        'client-authenticator-providers'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationClientAuthenticatorProviders<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationClientAuthenticatorProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['authentication']['client-authenticator-providers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationClientAuthenticatorProvidersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).authentication[
          'client-authenticator-providers'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmAuthenticationConfigDescriptionProviderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['config-description']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/authentication/config-description/{providerId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmAuthenticationConfigDescriptionProviderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['config-description']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmAuthenticationConfigDescriptionProviderIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .authentication['config-description'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationConfigDescriptionProviderId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['config-description']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationConfigDescriptionProviderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['authentication']['config-description']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmAuthenticationConfigDescriptionProviderIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .authentication['config-description'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmAuthenticationConfigIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['config']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/authentication/config/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmAuthenticationConfigIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['config']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['authentication']['config']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationConfigIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .authentication.config(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationConfigId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['config']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationConfigIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['authentication']['config']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationConfigIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .authentication.config(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['config']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .authentication.config(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmAuthenticationConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['config']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmAuthenticationConfigIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['config']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .authentication.config(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmAuthenticationConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['config']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['config']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmAuthenticationConfigIdMutationOptions<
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

export function getPostRealmAuthenticationExecutionsMutationKey() {
  return ['{realm}', '/{realm}/authentication/executions', 'POST'] as const
}

export function getPostRealmAuthenticationExecutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).authentication.executions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmAuthenticationExecutionsMutationOptions<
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

export function getRealmAuthenticationExecutionsExecutionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/authentication/executions/{executionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmAuthenticationExecutionsExecutionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationExecutionsExecutionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .authentication.executions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationExecutionsExecutionId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationExecutionsExecutionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['authentication']['executions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmAuthenticationExecutionsExecutionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .authentication.executions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .authentication.executions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmAuthenticationExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['executions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmAuthenticationExecutionsExecutionIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .authentication.executions(toValue(params2))
        .config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationExecutionsExecutionIdConfig<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmAuthenticationExecutionsExecutionIdConfigMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .authentication.executions(toValue(params2))
        ['lower-priority'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationExecutionsExecutionIdLowerPriority<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostRealmAuthenticationExecutionsExecutionIdLowerPriorityMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .authentication.executions(toValue(params2))
        ['raise-priority'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationExecutionsExecutionIdRaisePriority<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['executions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostRealmAuthenticationExecutionsExecutionIdRaisePriorityMutationOptions<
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

export function getRealmAuthenticationFlowsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/authentication/flows', toValue(params)] as const
}

export function getRealmAuthenticationFlowsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['authentication']['flows']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationFlowsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).authentication.flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationFlows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['authentication']['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationFlowsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).authentication.flows.get({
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

export function getPostRealmAuthenticationFlowsMutationKey() {
  return ['{realm}', '/{realm}/authentication/flows', 'POST'] as const
}

export function getPostRealmAuthenticationFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).authentication.flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['authentication']['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmAuthenticationFlowsMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .authentication.flows(toValue(params2))
        .copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationFlowsFlowAliasCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmAuthenticationFlowsFlowAliasCopyMutationOptions<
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

export function getRealmAuthenticationFlowsFlowAliasExecutionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/authentication/flows/{flowAlias}/executions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmAuthenticationFlowsFlowAliasExecutionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmAuthenticationFlowsFlowAliasExecutionsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .authentication.flows(toValue(params2))
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationFlowsFlowAliasExecutions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmAuthenticationFlowsFlowAliasExecutionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['authentication']['flows']>['executions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmAuthenticationFlowsFlowAliasExecutionsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .authentication.flows(toValue(params2))
          .executions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .authentication.flows(toValue(params2))
        .executions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmAuthenticationFlowsFlowAliasExecutions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmAuthenticationFlowsFlowAliasExecutionsMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .authentication.flows(toValue(params2))
        .executions.execution.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationFlowsFlowAliasExecutionsExecution<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostRealmAuthenticationFlowsFlowAliasExecutionsExecutionMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .authentication.flows(toValue(params2))
        .executions.flow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationFlowsFlowAliasExecutionsFlow<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmAuthenticationFlowsFlowAliasExecutionsFlowMutationOptions<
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

export function getRealmAuthenticationFlowsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/authentication/flows/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmAuthenticationFlowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationFlowsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .authentication.flows(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationFlowsId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationFlowsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['authentication']['flows']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationFlowsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .authentication.flows(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .authentication.flows(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmAuthenticationFlowsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmAuthenticationFlowsIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .authentication.flows(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmAuthenticationFlowsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['flows']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['authentication']['flows']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmAuthenticationFlowsIdMutationOptions<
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

export function getRealmAuthenticationFormActionProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/authentication/form-action-providers', toValue(params)] as const
}

export function getRealmAuthenticationFormActionProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<
    ReturnType<typeof client>['authentication']['form-action-providers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationFormActionProvidersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).authentication[
        'form-action-providers'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationFormActionProviders<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['form-action-providers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationFormActionProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['authentication']['form-action-providers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationFormActionProvidersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).authentication[
          'form-action-providers'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmAuthenticationFormProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/authentication/form-providers', toValue(params)] as const
}

export function getRealmAuthenticationFormProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['authentication']['form-providers']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationFormProvidersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).authentication['form-providers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationFormProviders<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client>['authentication']['form-providers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client>['authentication']['form-providers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationFormProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['authentication']['form-providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationFormProvidersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).authentication['form-providers'].get({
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

export function getRealmAuthenticationPerClientConfigDescriptionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/authentication/per-client-config-description',
    toValue(params),
  ] as const
}

export function getRealmAuthenticationPerClientConfigDescriptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<
    ReturnType<typeof client>['authentication']['per-client-config-description']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationPerClientConfigDescriptionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).authentication[
        'per-client-config-description'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationPerClientConfigDescription<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['per-client-config-description']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationPerClientConfigDescriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['authentication']['per-client-config-description']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationPerClientConfigDescriptionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).authentication[
          'per-client-config-description'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).authentication[
        'register-required-action'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationRegisterRequiredAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['authentication']['register-required-action']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmAuthenticationRegisterRequiredActionMutationOptions<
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

export function getRealmAuthenticationRequiredActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/authentication/required-actions', toValue(params)] as const
}

export function getRealmAuthenticationRequiredActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['authentication']['required-actions']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationRequiredActionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).authentication['required-actions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationRequiredActions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client>['authentication']['required-actions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client>['authentication']['required-actions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationRequiredActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['authentication']['required-actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationRequiredActionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).authentication[
          'required-actions'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmAuthenticationRequiredActionsAliasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/authentication/required-actions/{alias}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmAuthenticationRequiredActionsAliasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationRequiredActionsAliasQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .authentication['required-actions'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationRequiredActionsAlias<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationRequiredActionsAliasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationRequiredActionsAliasQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .authentication['required-actions'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .authentication['required-actions'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmAuthenticationRequiredActionsAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['authentication']['required-actions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmAuthenticationRequiredActionsAliasMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .authentication['required-actions'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmAuthenticationRequiredActionsAlias<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmAuthenticationRequiredActionsAliasMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .authentication['required-actions'](toValue(params2))
        ['lower-priority'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationRequiredActionsAliasLowerPriority<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostRealmAuthenticationRequiredActionsAliasLowerPriorityMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .authentication['required-actions'](toValue(params2))
        ['raise-priority'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmAuthenticationRequiredActionsAliasRaisePriority<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['authentication']['required-actions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostRealmAuthenticationRequiredActionsAliasRaisePriorityMutationOptions<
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

export function getRealmAuthenticationUnregisteredRequiredActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/authentication/unregistered-required-actions',
    toValue(params),
  ] as const
}

export function getRealmAuthenticationUnregisteredRequiredActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<
    ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmAuthenticationUnregisteredRequiredActionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).authentication[
        'unregistered-required-actions'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmAuthenticationUnregisteredRequiredActions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmAuthenticationUnregisteredRequiredActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['authentication']['unregistered-required-actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmAuthenticationUnregisteredRequiredActionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).authentication[
          'unregistered-required-actions'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['clear-keys-cache'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClearKeysCache<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-keys-cache']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClearKeysCacheMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmClearRealmCacheMutationKey() {
  return ['{realm}', '/{realm}/clear-realm-cache', 'POST'] as const
}

export function getPostRealmClearRealmCacheMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-realm-cache']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['clear-realm-cache'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClearRealmCache<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-realm-cache']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClearRealmCacheMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmClearUserCacheMutationKey() {
  return ['{realm}', '/{realm}/clear-user-cache', 'POST'] as const
}

export function getPostRealmClearUserCacheMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-user-cache']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['clear-user-cache'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClearUserCache<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clear-user-cache']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClearUserCacheMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmClientDescriptionConverterMutationKey() {
  return ['{realm}', '/{realm}/client-description-converter', 'POST'] as const
}

export function getPostRealmClientDescriptionConverterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-description-converter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['client-description-converter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientDescriptionConverter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-description-converter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientDescriptionConverterMutationOptions<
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

export function getRealmClientRegistrationPolicyProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/client-registration-policy/providers', toValue(params)] as const
}

export function getRealmClientRegistrationPolicyProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<
    ReturnType<typeof client>['client-registration-policy']['providers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientRegistrationPolicyProvidersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))[
        'client-registration-policy'
      ].providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientRegistrationPolicyProviders<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client>['client-registration-policy']['providers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientRegistrationPolicyProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client>['client-registration-policy']['providers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientRegistrationPolicyProvidersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))[
          'client-registration-policy'
        ].providers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientScopesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/client-scopes', toValue(params)] as const
}

export function getRealmClientScopesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['client-scopes']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmClientScopesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['client-scopes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientScopesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['client-scopes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientScopesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['client-scopes'].get({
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

export function getPostRealmClientScopesMutationKey() {
  return ['{realm}', '/{realm}/client-scopes', 'POST'] as const
}

export function getPostRealmClientScopesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['client-scopes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientScopes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-scopes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientScopesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmClientScopesId1ProtocolMappersModelsId2QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
    >[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientScopesId1ProtocolMappersModelsId2QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientScopesId1ProtocolMappersModelsId2QueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['protocol-mappers'].models(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesId1ProtocolMappersModelsId2<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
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
                    ReturnType<typeof client>['client-scopes']
                  >['protocol-mappers']['models']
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
                    ReturnType<typeof client>['client-scopes']
                  >['protocol-mappers']['models']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientScopesId1ProtocolMappersModelsId2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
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
        getRealmClientScopesId1ProtocolMappersModelsId2QueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          ['protocol-mappers'].models(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
    >[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['protocol-mappers'].models(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmClientScopesId1ProtocolMappersModelsId2<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmClientScopesId1ProtocolMappersModelsId2MutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
    >[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['protocol-mappers'].models(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientScopesId1ProtocolMappersModelsId2<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientScopesId1ProtocolMappersModelsId2MutationOptions<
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

export function getRealmClientScopesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
) {
  return ['{realm}', '/{realm}/client-scopes/{id}', toValue(params), toValue(params2)] as const
}

export function getRealmClientScopesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmClientScopesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientScopesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['client-scopes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientScopesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmClientScopesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmClientScopesIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientScopesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['client-scopes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientScopesIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['protocol-mappers']['add-models'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientScopesIdProtocolMappersAddModels<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientScopesIdProtocolMappersAddModelsMutationOptions<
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

export function getRealmClientScopesIdProtocolMappersModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/protocol-mappers/models',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientScopesIdProtocolMappersModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientScopesIdProtocolMappersModelsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['protocol-mappers'].models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesIdProtocolMappersModels<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientScopesIdProtocolMappersModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['models']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientScopesIdProtocolMappersModelsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          ['protocol-mappers'].models.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['protocol-mappers'].models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientScopesIdProtocolMappersModels<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientScopesIdProtocolMappersModelsMutationOptions<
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

export function getRealmClientScopesIdProtocolMappersProtocolProtocolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
    >[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/protocol-mappers/protocol/{protocol}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientScopesIdProtocolMappersProtocolProtocolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientScopesIdProtocolMappersProtocolProtocolQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['protocol-mappers'].protocol(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesIdProtocolMappersProtocolProtocol<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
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
                    ReturnType<typeof client>['client-scopes']
                  >['protocol-mappers']['protocol']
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
                    ReturnType<typeof client>['client-scopes']
                  >['protocol-mappers']['protocol']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientScopesIdProtocolMappersProtocolProtocolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['protocol-mappers']['protocol']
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
        getRealmClientScopesIdProtocolMappersProtocolProtocolQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          ['protocol-mappers'].protocol(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientScopesIdScopeMappingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientScopesIdScopeMappingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientScopesIdScopeMappingsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesIdScopeMappings<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientScopesIdScopeMappingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientScopesIdScopeMappingsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          ['scope-mappings'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientScopesIdScopeMappingsClientsClientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientScopesIdScopeMappingsClientsClientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientScopesIdScopeMappingsClientsClientQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].clients(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesIdScopeMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientScopesIdScopeMappingsClientsClientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
        getRealmClientScopesIdScopeMappingsClientsClientQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          ['scope-mappings'].clients(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].clients(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientScopesIdScopeMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientScopesIdScopeMappingsClientsClientMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].clients(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientScopesIdScopeMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientScopesIdScopeMappingsClientsClientMutationOptions<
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

export function getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}/available',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].clients(toValue(params3))
        .available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesIdScopeMappingsClientsClientAvailable<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
                >['available']['get']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
                >['available']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
      >['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientScopesIdScopeMappingsClientsClientAvailableQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          ['scope-mappings'].clients(toValue(params3))
          .available.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}/composite',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
    >['composite']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].clients(toValue(params3))
        .composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesIdScopeMappingsClientsClientComposite<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
                >['composite']['get']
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
                    ReturnType<typeof client>['client-scopes']
                  >['scope-mappings']['clients']
                >['composite']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['clients']
      >['composite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientScopesIdScopeMappingsClientsClientCompositeQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          ['scope-mappings'].clients(toValue(params3))
          .composite.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientScopesIdScopeMappingsRealmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/realm',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientScopesIdScopeMappingsRealmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientScopesIdScopeMappingsRealmQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesIdScopeMappingsRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientScopesIdScopeMappingsRealmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['client-scopes']>['scope-mappings']['realm']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientScopesIdScopeMappingsRealmQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          ['scope-mappings'].realm.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].realm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientScopesIdScopeMappingsRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientScopesIdScopeMappingsRealmMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].realm.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientScopesIdScopeMappingsRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientScopesIdScopeMappingsRealmMutationOptions<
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

export function getRealmClientScopesIdScopeMappingsRealmAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/realm/available',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientScopesIdScopeMappingsRealmAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['client-scopes']
    >['scope-mappings']['realm']['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientScopesIdScopeMappingsRealmAvailableQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].realm.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesIdScopeMappingsRealmAvailable<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientScopesIdScopeMappingsRealmAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['client-scopes']
      >['scope-mappings']['realm']['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientScopesIdScopeMappingsRealmAvailableQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          ['scope-mappings'].realm.available.get({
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

export function getRealmClientScopesIdScopeMappingsRealmCompositeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/client-scopes/{id}/scope-mappings/realm/composite',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientScopesIdScopeMappingsRealmCompositeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['client-scopes']
    >['scope-mappings']['realm']['composite']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientScopesIdScopeMappingsRealmCompositeQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['client-scopes'](toValue(params2))
        ['scope-mappings'].realm.composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientScopesIdScopeMappingsRealmComposite<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['client-scopes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientScopesIdScopeMappingsRealmCompositeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['client-scopes']
      >['scope-mappings']['realm']['composite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientScopesIdScopeMappingsRealmCompositeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['client-scopes'](toValue(params2))
          ['scope-mappings'].realm.composite.get({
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

export function getRealmClientSessionStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/client-session-stats', toValue(params)] as const
}

export function getRealmClientSessionStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['client-session-stats']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmClientSessionStatsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['client-session-stats'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientSessionStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['client-session-stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['client-session-stats']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['client-session-stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['client-session-stats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientSessionStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['client-session-stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientSessionStatsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['client-session-stats'].get({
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

export function getRealmClientsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/clients', toValue(params), keyArgs] as const
}

export function getRealmClientsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['clients']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmClientsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['clients']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['clients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['clients']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).clients.get({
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

export function getPostRealmClientsMutationKey() {
  return ['{realm}', '/{realm}/clients', 'POST'] as const
}

export function getPostRealmClientsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmClientsInitialAccessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/clients-initial-access', toValue(params)] as const
}

export function getRealmClientsInitialAccessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['clients-initial-access']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmClientsInitialAccessQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['clients-initial-access'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsInitialAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsInitialAccessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['clients-initial-access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsInitialAccessQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['clients-initial-access'].get({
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

export function getPostRealmClientsInitialAccessMutationKey() {
  return ['{realm}', '/{realm}/clients-initial-access', 'POST'] as const
}

export function getPostRealmClientsInitialAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['clients-initial-access'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsInitialAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['clients-initial-access']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsInitialAccessMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients-initial-access']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['clients-initial-access'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientsInitialAccessId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients-initial-access']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients-initial-access']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientsInitialAccessIdMutationOptions<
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

export function getRealmClientsId1ProtocolMappersModelsId2QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id1}/protocol-mappers/models/{id2}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsId1ProtocolMappersModelsId2QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsId1ProtocolMappersModelsId2QueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['protocol-mappers'].models(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsId1ProtocolMappersModelsId2<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsId1ProtocolMappersModelsId2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']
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
        getRealmClientsId1ProtocolMappersModelsId2QueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['protocol-mappers'].models(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['protocol-mappers'].models(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmClientsId1ProtocolMappersModelsId2<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmClientsId1ProtocolMappersModelsId2MutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['protocol-mappers'].models(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientsId1ProtocolMappersModelsId2<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientsId1ProtocolMappersModelsId2MutationOptions<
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

export function getRealmClientsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return ['{realm}', '/{realm}/clients/{id}', toValue(params), toValue(params2)] as const
}

export function getRealmClientsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmClientsIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientsIdMutationOptions<TError, TOnMutateResult>(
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

export function getRealmClientsIdCertificatesAttrQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/certificates/{attr}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsIdCertificatesAttrQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdCertificatesAttrQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .certificates(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdCertificatesAttr<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdCertificatesAttrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['certificates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdCertificatesAttrQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .certificates(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .certificates(toValue(params3))
        .download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdCertificatesAttrDownload<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdCertificatesAttrDownloadMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .certificates(toValue(params3))
        .generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdCertificatesAttrGenerate<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdCertificatesAttrGenerateMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .certificates(toValue(params3))
        ['generate-and-download'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdCertificatesAttrGenerateAndDownload<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdCertificatesAttrGenerateAndDownloadMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .certificates(toValue(params3))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdCertificatesAttrUpload<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdCertificatesAttrUploadMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .certificates(toValue(params3))
        ['upload-certificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdCertificatesAttrUploadCertificate<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['certificates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdCertificatesAttrUploadCertificateMutationOptions<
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

export function getRealmClientsIdClientSecretQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/client-secret',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdClientSecretQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdClientSecretQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['client-secret'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdClientSecret<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdClientSecretQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['client-secret']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdClientSecretQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['client-secret'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['client-secret'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdClientSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['client-secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdClientSecretMutationOptions<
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

export function getRealmClientsIdDefaultClientScopesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/default-client-scopes',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdDefaultClientScopesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdDefaultClientScopesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['default-client-scopes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdDefaultClientScopes<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdDefaultClientScopesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdDefaultClientScopesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['default-client-scopes'].get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['default-client-scopes'](toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmClientsIdDefaultClientScopesClientScopeId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmClientsIdDefaultClientScopesClientScopeIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['default-client-scopes'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientsIdDefaultClientScopesClientScopeId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['default-client-scopes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientsIdDefaultClientScopesClientScopeIdMutationOptions<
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

export function getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['clients']
    >['evaluate-scopes']['generate-example-access-token']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['evaluate-scopes']['generate-example-access-token'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdEvaluateScopesGenerateExampleAccessToken<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['clients']
      >['evaluate-scopes']['generate-example-access-token']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdEvaluateScopesGenerateExampleAccessTokenQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['evaluate-scopes']['generate-example-access-token'].get({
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

export function getRealmClientsIdEvaluateScopesProtocolMappersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['protocol-mappers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/evaluate-scopes/protocol-mappers',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmClientsIdEvaluateScopesProtocolMappersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['protocol-mappers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdEvaluateScopesProtocolMappersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['evaluate-scopes']['protocol-mappers'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdEvaluateScopesProtocolMappers<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdEvaluateScopesProtocolMappersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['protocol-mappers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdEvaluateScopesProtocolMappersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['evaluate-scopes']['protocol-mappers'].get({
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

export function getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
    >['granted']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['evaluate-scopes']['scope-mappings'](toValue(params3))
        .granted.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGranted<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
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
                    ReturnType<typeof client>['clients']
                  >['evaluate-scopes']['scope-mappings']
                >['granted']['get']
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
                    ReturnType<typeof client>['clients']
                  >['evaluate-scopes']['scope-mappings']
                >['granted']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
      >['granted']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGrantedQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['evaluate-scopes']['scope-mappings'](toValue(params3))
          .granted.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
    >['not-granted']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['evaluate-scopes']['scope-mappings'](toValue(params3))
        ['not-granted'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGranted<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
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
                    ReturnType<typeof client>['clients']
                  >['evaluate-scopes']['scope-mappings']
                >['not-granted']['get']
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
                    ReturnType<typeof client>['clients']
                  >['evaluate-scopes']['scope-mappings']
                >['not-granted']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['evaluate-scopes']['scope-mappings']
      >['not-granted']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGrantedQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['evaluate-scopes']['scope-mappings'](toValue(params3))
          ['not-granted'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdInstallationProvidersProviderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/installation/providers/{providerId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsIdInstallationProvidersProviderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdInstallationProvidersProviderIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .installation.providers(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdInstallationProvidersProviderId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdInstallationProvidersProviderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['installation']['providers']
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
        getRealmClientsIdInstallationProvidersProviderIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .installation.providers(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdManagementPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/management/permissions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdManagementPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdManagementPermissionsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdManagementPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['management']['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdManagementPermissionsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .management.permissions.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmClientsIdManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmClientsIdManagementPermissionsMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .nodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdNodesMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['nodes']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .nodes(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientsIdNodesNode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['nodes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['nodes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientsIdNodesNodeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
    params3,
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

export function getRealmClientsIdOfflineSessionCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/offline-session-count',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdOfflineSessionCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdOfflineSessionCountQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['offline-session-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdOfflineSessionCount<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdOfflineSessionCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['offline-session-count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdOfflineSessionCountQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['offline-session-count'].get({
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

export function getRealmClientsIdOfflineSessionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/offline-sessions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmClientsIdOfflineSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdOfflineSessionsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['offline-sessions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdOfflineSessions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdOfflineSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['offline-sessions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdOfflineSessionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['offline-sessions'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdOptionalClientScopesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/optional-client-scopes',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdOptionalClientScopesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdOptionalClientScopesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['optional-client-scopes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdOptionalClientScopes<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdOptionalClientScopesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdOptionalClientScopesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['optional-client-scopes'].get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['optional-client-scopes'](toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmClientsIdOptionalClientScopesClientScopeId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmClientsIdOptionalClientScopesClientScopeIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['optional-client-scopes'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientsIdOptionalClientScopesClientScopeId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['optional-client-scopes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientsIdOptionalClientScopesClientScopeIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['protocol-mappers']['add-models'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdProtocolMappersAddModels<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdProtocolMappersAddModelsMutationOptions<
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

export function getRealmClientsIdProtocolMappersModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/protocol-mappers/models',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdProtocolMappersModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdProtocolMappersModelsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['protocol-mappers'].models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdProtocolMappersModels<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdProtocolMappersModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['models']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdProtocolMappersModelsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['protocol-mappers'].models.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['protocol-mappers'].models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdProtocolMappersModels<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdProtocolMappersModelsMutationOptions<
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

export function getRealmClientsIdProtocolMappersProtocolProtocolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/protocol-mappers/protocol/{protocol}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsIdProtocolMappersProtocolProtocolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdProtocolMappersProtocolProtocolQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['protocol-mappers'].protocol(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdProtocolMappersProtocolProtocol<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdProtocolMappersProtocolProtocolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['protocol-mappers']['protocol']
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
        getRealmClientsIdProtocolMappersProtocolProtocolQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['protocol-mappers'].protocol(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['push-revocation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdPushRevocation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['push-revocation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdPushRevocationMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['registration-access-token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdRegistrationAccessToken<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdRegistrationAccessTokenMutationOptions<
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

export function getRealmClientsIdRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmClientsIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdRolesQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdRolesQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdRolesMutationOptions<TError, TOnMutateResult>(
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

export function getRealmClientsIdRolesRoleNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsIdRolesRoleNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdRolesRoleNameQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdRolesRoleName<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdRolesRoleNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdRolesRoleNameQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .roles(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmClientsIdRolesRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmClientsIdRolesRoleNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientsIdRolesRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientsIdRolesRoleNameMutationOptions<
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

export function getRealmClientsIdRolesRoleNameCompositesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/composites',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsIdRolesRoleNameCompositesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdRolesRoleNameCompositesQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .composites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdRolesRoleNameComposites<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdRolesRoleNameCompositesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdRolesRoleNameCompositesQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .roles(toValue(params3))
          .composites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .composites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdRolesRoleNameComposites<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdRolesRoleNameCompositesMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .composites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientsIdRolesRoleNameComposites<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientsIdRolesRoleNameCompositesMutationOptions<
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

export function getRealmClientsIdRolesRoleNameCompositesClientsClientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['clients']
    >[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/composites/clients/{client}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getRealmClientsIdRolesRoleNameCompositesClientsClientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['clients']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['clients']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdRolesRoleNameCompositesClientsClientQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .composites.clients(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdRolesRoleNameCompositesClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['composites']['clients']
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
                    ReturnType<ReturnType<typeof client>['clients']>['roles']
                  >['composites']['clients']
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
                    ReturnType<ReturnType<typeof client>['clients']>['roles']
                  >['composites']['clients']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdRolesRoleNameCompositesClientsClientQueryKey>
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdRolesRoleNameCompositesClientsClientQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .roles(toValue(params3))
          .composites.clients(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdRolesRoleNameCompositesRealmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/composites/realm',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsIdRolesRoleNameCompositesRealmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['roles']
    >['composites']['realm']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdRolesRoleNameCompositesRealmQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .composites.realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdRolesRoleNameCompositesRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdRolesRoleNameCompositesRealmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['roles']
      >['composites']['realm']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdRolesRoleNameCompositesRealmQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .roles(toValue(params3))
          .composites.realm.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdRolesRoleNameGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/groups',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getRealmClientsIdRolesRoleNameGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdRolesRoleNameGroupsQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdRolesRoleNameGroups<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdRolesRoleNameGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdRolesRoleNameGroupsQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .roles(toValue(params3))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdRolesRoleNameManagementPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/management/permissions',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsIdRolesRoleNameManagementPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['roles']
    >['management']['permissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdRolesRoleNameManagementPermissionsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdRolesRoleNameManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdRolesRoleNameManagementPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['roles']
      >['management']['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdRolesRoleNameManagementPermissionsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .roles(toValue(params3))
          .management.permissions.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmClientsIdRolesRoleNameManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmClientsIdRolesRoleNameManagementPermissionsMutationOptions<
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

export function getRealmClientsIdRolesRoleNameUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/roles/{role-name}/users',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getRealmClientsIdRolesRoleNameUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdRolesRoleNameUsersQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        .roles(toValue(params3))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdRolesRoleNameUsers<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['roles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdRolesRoleNameUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['clients']>['roles']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdRolesRoleNameUsersQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          .roles(toValue(params3))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdScopeMappingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdScopeMappingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdScopeMappingsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdScopeMappings<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdScopeMappingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdScopeMappingsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['scope-mappings'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdScopeMappingsClientsClientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/clients/{client}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsIdScopeMappingsClientsClientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdScopeMappingsClientsClientQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].clients(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdScopeMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdScopeMappingsClientsClientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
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
        getRealmClientsIdScopeMappingsClientsClientQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['scope-mappings'].clients(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].clients(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdScopeMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdScopeMappingsClientsClientMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].clients(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientsIdScopeMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientsIdScopeMappingsClientsClientMutationOptions<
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

export function getRealmClientsIdScopeMappingsClientsClientAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/clients/{client}/available',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsIdScopeMappingsClientsClientAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
    >['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdScopeMappingsClientsClientAvailableQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].clients(toValue(params3))
        .available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdScopeMappingsClientsClientAvailable<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdScopeMappingsClientsClientAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
      >['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdScopeMappingsClientsClientAvailableQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['scope-mappings'].clients(toValue(params3))
          .available.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdScopeMappingsClientsClientCompositeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/clients/{client}/composite',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmClientsIdScopeMappingsClientsClientCompositeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
    >['composite']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmClientsIdScopeMappingsClientsClientCompositeQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].clients(toValue(params3))
        .composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdScopeMappingsClientsClientComposite<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdScopeMappingsClientsClientCompositeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['clients']
      >['composite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdScopeMappingsClientsClientCompositeQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['scope-mappings'].clients(toValue(params3))
          .composite.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdScopeMappingsRealmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/realm',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdScopeMappingsRealmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdScopeMappingsRealmQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdScopeMappingsRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdScopeMappingsRealmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdScopeMappingsRealmQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['scope-mappings'].realm.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].realm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmClientsIdScopeMappingsRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmClientsIdScopeMappingsRealmMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].realm.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmClientsIdScopeMappingsRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmClientsIdScopeMappingsRealmMutationOptions<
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

export function getRealmClientsIdScopeMappingsRealmAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/realm/available',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdScopeMappingsRealmAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdScopeMappingsRealmAvailableQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].realm.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdScopeMappingsRealmAvailable<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdScopeMappingsRealmAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['clients']
      >['scope-mappings']['realm']['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdScopeMappingsRealmAvailableQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['scope-mappings'].realm.available.get({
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

export function getRealmClientsIdScopeMappingsRealmCompositeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/scope-mappings/realm/composite',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdScopeMappingsRealmCompositeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['scope-mappings']['realm']['composite']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdScopeMappingsRealmCompositeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['scope-mappings'].realm.composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdScopeMappingsRealmComposite<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmClientsIdScopeMappingsRealmCompositeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['clients']
      >['scope-mappings']['realm']['composite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdScopeMappingsRealmCompositeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['scope-mappings'].realm.composite.get({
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

export function getRealmClientsIdServiceAccountUserQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/service-account-user',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdServiceAccountUserQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdServiceAccountUserQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['service-account-user'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdServiceAccountUser<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdServiceAccountUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['service-account-user']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdServiceAccountUserQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['service-account-user'].get({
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

export function getRealmClientsIdSessionCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/session-count',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdSessionCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdSessionCountQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['session-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdSessionCount<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdSessionCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['session-count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdSessionCountQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['session-count'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmClientsIdTestNodesAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/clients/{id}/test-nodes-available',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmClientsIdTestNodesAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdTestNodesAvailableQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['test-nodes-available'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdTestNodesAvailable<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdTestNodesAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['test-nodes-available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmClientsIdTestNodesAvailableQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['test-nodes-available'].get({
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

export function getRealmClientsIdUserSessionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/clients/{id}/user-sessions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmClientsIdUserSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmClientsIdUserSessionsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .clients(toValue(params2))
        ['user-sessions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmClientsIdUserSessions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmClientsIdUserSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['clients']>['user-sessions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmClientsIdUserSessionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .clients(toValue(params2))
          ['user-sessions'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmComponentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['components']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/components', toValue(params), keyArgs] as const
}

export function getRealmComponentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['components']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmComponentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).components.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmComponents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['components']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['components']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['components']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmComponentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['components']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmComponentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).components.get({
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

export function getPostRealmComponentsMutationKey() {
  return ['{realm}', '/{realm}/components', 'POST'] as const
}

export function getPostRealmComponentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['components']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).components.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmComponents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['components']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmComponentsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmComponentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['components']>[0]>,
) {
  return ['{realm}', '/{realm}/components/{id}', toValue(params), toValue(params2)] as const
}

export function getRealmComponentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['components']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['components']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmComponentsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .components(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmComponentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['components']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmComponentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['components']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmComponentsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .components(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['components']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .components(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmComponentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['components']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmComponentsIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['components']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .components(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmComponentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['components']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['components']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmComponentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getRealmComponentsIdSubComponentTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['components']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/components/{id}/sub-component-types',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmComponentsIdSubComponentTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['components']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmComponentsIdSubComponentTypesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .components(toValue(params2))
        ['sub-component-types'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmComponentsIdSubComponentTypes<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['components']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmComponentsIdSubComponentTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['components']>['sub-component-types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmComponentsIdSubComponentTypesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .components(toValue(params2))
          ['sub-component-types'].get({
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

export function getRealmCredentialRegistratorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/credential-registrators', toValue(params)] as const
}

export function getRealmCredentialRegistratorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['credential-registrators']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmCredentialRegistratorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['credential-registrators'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmCredentialRegistrators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['credential-registrators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['credential-registrators']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['credential-registrators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['credential-registrators']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmCredentialRegistratorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['credential-registrators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmCredentialRegistratorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['credential-registrators'].get({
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

export function getRealmDefaultDefaultClientScopesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/default-default-client-scopes', toValue(params)] as const
}

export function getRealmDefaultDefaultClientScopesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['default-default-client-scopes']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmDefaultDefaultClientScopesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['default-default-client-scopes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmDefaultDefaultClientScopes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['default-default-client-scopes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['default-default-client-scopes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['default-default-client-scopes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['default-default-client-scopes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmDefaultDefaultClientScopesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['default-default-client-scopes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmDefaultDefaultClientScopesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['default-default-client-scopes'].get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['default-default-client-scopes']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['default-default-client-scopes'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmDefaultDefaultClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['default-default-client-scopes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmDefaultDefaultClientScopesClientScopeIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['default-default-client-scopes']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['default-default-client-scopes'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmDefaultDefaultClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-default-client-scopes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['default-default-client-scopes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmDefaultDefaultClientScopesClientScopeIdMutationOptions<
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

export function getRealmDefaultGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/default-groups', toValue(params)] as const
}

export function getRealmDefaultGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['default-groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmDefaultGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['default-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmDefaultGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['default-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['default-groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['default-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['default-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmDefaultGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['default-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmDefaultGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['default-groups'].get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['default-groups']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['default-groups'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmDefaultGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['default-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['default-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmDefaultGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['default-groups']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['default-groups'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmDefaultGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['default-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['default-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmDefaultGroupsGroupIdMutationOptions<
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

export function getRealmDefaultOptionalClientScopesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/default-optional-client-scopes', toValue(params)] as const
}

export function getRealmDefaultOptionalClientScopesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['default-optional-client-scopes']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmDefaultOptionalClientScopesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['default-optional-client-scopes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmDefaultOptionalClientScopes<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmDefaultOptionalClientScopesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['default-optional-client-scopes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmDefaultOptionalClientScopesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['default-optional-client-scopes'].get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['default-optional-client-scopes']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['default-optional-client-scopes'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmDefaultOptionalClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['default-optional-client-scopes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmDefaultOptionalClientScopesClientScopeIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['default-optional-client-scopes']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['default-optional-client-scopes'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmDefaultOptionalClientScopesClientScopeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['default-optional-client-scopes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['default-optional-client-scopes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmDefaultOptionalClientScopesClientScopeIdMutationOptions<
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

export function getRealmEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/events', toValue(params), keyArgs] as const
}

export function getRealmEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).events.get({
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

export function getDeleteRealmEventsMutationKey() {
  return ['{realm}', '/{realm}/events', 'DELETE'] as const
}

export function getDeleteRealmEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).events.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmEventsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmEventsConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/events/config', toValue(params)] as const
}

export function getRealmEventsConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['events']['config']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmEventsConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).events.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmEventsConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['events']['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['config']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['events']['config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['events']['config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmEventsConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['events']['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmEventsConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).events.config.get({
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

export function getPutRealmEventsConfigMutationKey() {
  return ['{realm}', '/{realm}/events/config', 'PUT'] as const
}

export function getPutRealmEventsConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).events.config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmEventsConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['events']['config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmEventsConfigMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmGroupByPathPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['group-by-path']>[0]>,
) {
  return ['{realm}', '/{realm}/group-by-path/{path}', toValue(params), toValue(params2)] as const
}

export function getRealmGroupByPathPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['group-by-path']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmGroupByPathPathQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['group-by-path'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupByPathPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['group-by-path']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmGroupByPathPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['group-by-path']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmGroupByPathPathQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['group-by-path'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/groups', toValue(params), keyArgs] as const
}

export function getRealmGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).groups.get({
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

export function getPostRealmGroupsMutationKey() {
  return ['{realm}', '/{realm}/groups', 'POST'] as const
}

export function getPostRealmGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmGroups<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmGroupsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmGroupsCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['groups']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/groups/count', toValue(params), keyArgs] as const
}

export function getRealmGroupsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['groups']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmGroupsCountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).groups.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['count']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['groups']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['groups']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmGroupsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['groups']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmGroupsCountQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).groups.count.get({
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

export function getRealmGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
) {
  return ['{realm}', '/{realm}/groups/{id}', toValue(params), toValue(params2)] as const
}

export function getRealmGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmGroupsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmGroupsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmGroupsIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmGroupsIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .children.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmGroupsIdChildren<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['children']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmGroupsIdChildrenMutationOptions<TError, TOnMutateResult>(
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

export function getRealmGroupsIdManagementPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/management/permissions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmGroupsIdManagementPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmGroupsIdManagementPermissionsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsIdManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmGroupsIdManagementPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['groups']>['management']['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmGroupsIdManagementPermissionsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          .management.permissions.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmGroupsIdManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmGroupsIdManagementPermissionsMutationOptions<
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

export function getRealmGroupsIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/groups/{id}/members',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmGroupsIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmGroupsIdMembersQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmGroupsIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmGroupsIdMembersQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmGroupsIdRoleMappingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/role-mappings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmGroupsIdRoleMappingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmGroupsIdRoleMappingsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsIdRoleMappings<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmGroupsIdRoleMappingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmGroupsIdRoleMappingsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          ['role-mappings'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmGroupsIdRoleMappingsClientsClientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/role-mappings/clients/{client}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmGroupsIdRoleMappingsClientsClientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmGroupsIdRoleMappingsClientsClientQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].clients(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsIdRoleMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmGroupsIdRoleMappingsClientsClientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmGroupsIdRoleMappingsClientsClientQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          ['role-mappings'].clients(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].clients(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmGroupsIdRoleMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmGroupsIdRoleMappingsClientsClientMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].clients(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmGroupsIdRoleMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmGroupsIdRoleMappingsClientsClientMutationOptions<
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

export function getRealmGroupsIdRoleMappingsClientsClientAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/role-mappings/clients/{client}/available',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmGroupsIdRoleMappingsClientsClientAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
    >['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmGroupsIdRoleMappingsClientsClientAvailableQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].clients(toValue(params3))
        .available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsIdRoleMappingsClientsClientAvailable<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmGroupsIdRoleMappingsClientsClientAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
      >['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmGroupsIdRoleMappingsClientsClientAvailableQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          ['role-mappings'].clients(toValue(params3))
          .available.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmGroupsIdRoleMappingsClientsClientCompositeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/role-mappings/clients/{client}/composite',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmGroupsIdRoleMappingsClientsClientCompositeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
    >['composite']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmGroupsIdRoleMappingsClientsClientCompositeQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].clients(toValue(params3))
        .composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsIdRoleMappingsClientsClientComposite<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmGroupsIdRoleMappingsClientsClientCompositeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['clients']
      >['composite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmGroupsIdRoleMappingsClientsClientCompositeQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          ['role-mappings'].clients(toValue(params3))
          .composite.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmGroupsIdRoleMappingsRealmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/role-mappings/realm',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmGroupsIdRoleMappingsRealmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmGroupsIdRoleMappingsRealmQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsIdRoleMappingsRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmGroupsIdRoleMappingsRealmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmGroupsIdRoleMappingsRealmQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          ['role-mappings'].realm.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].realm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmGroupsIdRoleMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmGroupsIdRoleMappingsRealmMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].realm.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmGroupsIdRoleMappingsRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmGroupsIdRoleMappingsRealmMutationOptions<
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

export function getRealmGroupsIdRoleMappingsRealmAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/role-mappings/realm/available',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmGroupsIdRoleMappingsRealmAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmGroupsIdRoleMappingsRealmAvailableQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].realm.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsIdRoleMappingsRealmAvailable<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmGroupsIdRoleMappingsRealmAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmGroupsIdRoleMappingsRealmAvailableQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          ['role-mappings'].realm.available.get({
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

export function getRealmGroupsIdRoleMappingsRealmCompositeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/groups/{id}/role-mappings/realm/composite',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmGroupsIdRoleMappingsRealmCompositeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['composite']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmGroupsIdRoleMappingsRealmCompositeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        ['role-mappings'].realm.composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmGroupsIdRoleMappingsRealmComposite<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmGroupsIdRoleMappingsRealmCompositeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['groups']>['role-mappings']['realm']['composite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmGroupsIdRoleMappingsRealmCompositeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          ['role-mappings'].realm.composite.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['identity-provider'][
        'import-config'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmIdentityProviderImportConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['identity-provider']['import-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmIdentityProviderImportConfigMutationOptions<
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

export function getRealmIdentityProviderInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/identity-provider/instances', toValue(params)] as const
}

export function getRealmIdentityProviderInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['identity-provider']['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmIdentityProviderInstancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['identity-provider'].instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmIdentityProviderInstances<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['identity-provider']['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['identity-provider']['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmIdentityProviderInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['identity-provider']['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmIdentityProviderInstancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['identity-provider'].instances.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['identity-provider'].instances.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmIdentityProviderInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmIdentityProviderInstancesMutationOptions<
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

export function getRealmIdentityProviderInstancesAliasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmIdentityProviderInstancesAliasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmIdentityProviderInstancesAliasQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmIdentityProviderInstancesAlias<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmIdentityProviderInstancesAliasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmIdentityProviderInstancesAliasQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['identity-provider'].instances(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmIdentityProviderInstancesAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmIdentityProviderInstancesAliasMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmIdentityProviderInstancesAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmIdentityProviderInstancesAliasMutationOptions<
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

export function getRealmIdentityProviderInstancesAliasExportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/export',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmIdentityProviderInstancesAliasExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmIdentityProviderInstancesAliasExportQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmIdentityProviderInstancesAliasExport<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmIdentityProviderInstancesAliasExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['export']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmIdentityProviderInstancesAliasExportQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['identity-provider'].instances(toValue(params2))
          .export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmIdentityProviderInstancesAliasManagementPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/management/permissions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmIdentityProviderInstancesAliasManagementPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['identity-provider']['instances']
    >['management']['permissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmIdentityProviderInstancesAliasManagementPermissionsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmIdentityProviderInstancesAliasManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmIdentityProviderInstancesAliasManagementPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['identity-provider']['instances']
      >['management']['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmIdentityProviderInstancesAliasManagementPermissionsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['identity-provider'].instances(toValue(params2))
          .management.permissions.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmIdentityProviderInstancesAliasManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutRealmIdentityProviderInstancesAliasManagementPermissionsMutationOptions<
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

export function getRealmIdentityProviderInstancesAliasMapperTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/mapper-types',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmIdentityProviderInstancesAliasMapperTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mapper-types']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmIdentityProviderInstancesAliasMapperTypesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        ['mapper-types'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmIdentityProviderInstancesAliasMapperTypes<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmIdentityProviderInstancesAliasMapperTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mapper-types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmIdentityProviderInstancesAliasMapperTypesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['identity-provider'].instances(toValue(params2))
          ['mapper-types'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmIdentityProviderInstancesAliasMappersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/mappers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmIdentityProviderInstancesAliasMappersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmIdentityProviderInstancesAliasMappersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .mappers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmIdentityProviderInstancesAliasMappers<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmIdentityProviderInstancesAliasMappersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmIdentityProviderInstancesAliasMappersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['identity-provider'].instances(toValue(params2))
          .mappers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .mappers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmIdentityProviderInstancesAliasMappers<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmIdentityProviderInstancesAliasMappersMutationOptions<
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

export function getRealmIdentityProviderInstancesAliasMappersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
    >[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/identity-provider/instances/{alias}/mappers/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmIdentityProviderInstancesAliasMappersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmIdentityProviderInstancesAliasMappersIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .mappers(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmIdentityProviderInstancesAliasMappersId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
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
                  ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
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
                  ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmIdentityProviderInstancesAliasMappersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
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
        getRealmIdentityProviderInstancesAliasMappersIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['identity-provider'].instances(toValue(params2))
          .mappers(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
    >[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .mappers(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmIdentityProviderInstancesAliasMappersId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmIdentityProviderInstancesAliasMappersIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
    >[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['identity-provider'].instances(toValue(params2))
        .mappers(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmIdentityProviderInstancesAliasMappersId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['instances']>['mappers']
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmIdentityProviderInstancesAliasMappersIdMutationOptions<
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

export function getRealmIdentityProviderProvidersProviderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['providers']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/identity-provider/providers/{provider_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmIdentityProviderProvidersProviderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['providers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmIdentityProviderProvidersProviderIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['identity-provider'].providers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmIdentityProviderProvidersProviderId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client>['identity-provider']['providers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmIdentityProviderProvidersProviderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['identity-provider']['providers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmIdentityProviderProvidersProviderIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['identity-provider'].providers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmKeysQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{realm}', '/{realm}/keys', toValue(params)] as const
}

export function getRealmKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['keys']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).keys.get({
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

export function getPostRealmLogoutAllMutationKey() {
  return ['{realm}', '/{realm}/logout-all', 'POST'] as const
}

export function getPostRealmLogoutAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['logout-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['logout-all'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmLogoutAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['logout-all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmLogoutAllMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['partial-export'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmPartialExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['partial-export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmPartialExportMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).partialImport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmPartialImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['partialImport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmPartialImportMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['push-revocation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmPushRevocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['push-revocation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmPushRevocationMutationOptions<TError, TOnMutateResult>(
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

export function getRealmRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/roles', toValue(params), keyArgs] as const
}

export function getRealmRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmRolesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['roles']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmRolesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).roles.get({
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

export function getPostRealmRolesMutationKey() {
  return ['{realm}', '/{realm}/roles', 'POST'] as const
}

export function getPostRealmRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['roles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmRoles<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['roles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmRolesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmRolesByIdRoleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
) {
  return ['{realm}', '/{realm}/roles-by-id/{role-id}', toValue(params), toValue(params2)] as const
}

export function getRealmRolesByIdRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmRolesByIdRoleIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['roles-by-id'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesByIdRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmRolesByIdRoleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmRolesByIdRoleIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['roles-by-id'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['roles-by-id'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmRolesByIdRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmRolesByIdRoleIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['roles-by-id'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmRolesByIdRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmRolesByIdRoleIdMutationOptions<TError, TOnMutateResult>(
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

export function getRealmRolesByIdRoleIdCompositesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/roles-by-id/{role-id}/composites',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmRolesByIdRoleIdCompositesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmRolesByIdRoleIdCompositesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['roles-by-id'](toValue(params2))
        .composites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesByIdRoleIdComposites<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmRolesByIdRoleIdCompositesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmRolesByIdRoleIdCompositesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['roles-by-id'](toValue(params2))
          .composites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['roles-by-id'](toValue(params2))
        .composites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmRolesByIdRoleIdComposites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmRolesByIdRoleIdCompositesMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['roles-by-id'](toValue(params2))
        .composites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmRolesByIdRoleIdComposites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmRolesByIdRoleIdCompositesMutationOptions<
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

export function getRealmRolesByIdRoleIdCompositesClientsClientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/roles-by-id/{role-id}/composites/clients/{client}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmRolesByIdRoleIdCompositesClientsClientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmRolesByIdRoleIdCompositesClientsClientQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['roles-by-id'](toValue(params2))
        .composites.clients(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesByIdRoleIdCompositesClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmRolesByIdRoleIdCompositesClientsClientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['clients']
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
        getRealmRolesByIdRoleIdCompositesClientsClientQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['roles-by-id'](toValue(params2))
          .composites.clients(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmRolesByIdRoleIdCompositesRealmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/roles-by-id/{role-id}/composites/realm',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmRolesByIdRoleIdCompositesRealmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmRolesByIdRoleIdCompositesRealmQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['roles-by-id'](toValue(params2))
        .composites.realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesByIdRoleIdCompositesRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmRolesByIdRoleIdCompositesRealmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['roles-by-id']>['composites']['realm']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmRolesByIdRoleIdCompositesRealmQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['roles-by-id'](toValue(params2))
          .composites.realm.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmRolesByIdRoleIdManagementPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/roles-by-id/{role-id}/management/permissions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmRolesByIdRoleIdManagementPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmRolesByIdRoleIdManagementPermissionsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['roles-by-id'](toValue(params2))
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesByIdRoleIdManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmRolesByIdRoleIdManagementPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['roles-by-id']>['management']['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmRolesByIdRoleIdManagementPermissionsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['roles-by-id'](toValue(params2))
          .management.permissions.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['roles-by-id'](toValue(params2))
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmRolesByIdRoleIdManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles-by-id']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmRolesByIdRoleIdManagementPermissionsMutationOptions<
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

export function getRealmRolesRoleNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
) {
  return ['{realm}', '/{realm}/roles/{role-name}', toValue(params), toValue(params2)] as const
}

export function getRealmRolesRoleNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmRolesRoleNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmRolesRoleNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmRolesRoleNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .roles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmRolesRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmRolesRoleNameMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmRolesRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmRolesRoleNameMutationOptions<TError, TOnMutateResult>(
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

export function getRealmRolesRoleNameCompositesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/roles/{role-name}/composites',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmRolesRoleNameCompositesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmRolesRoleNameCompositesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .composites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesRoleNameComposites<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmRolesRoleNameCompositesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmRolesRoleNameCompositesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .roles(toValue(params2))
          .composites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .composites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmRolesRoleNameComposites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmRolesRoleNameCompositesMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .composites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmRolesRoleNameComposites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmRolesRoleNameCompositesMutationOptions<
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

export function getRealmRolesRoleNameCompositesClientsClientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/roles/{role-name}/composites/clients/{client}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmRolesRoleNameCompositesClientsClientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmRolesRoleNameCompositesClientsClientQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .composites.clients(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesRoleNameCompositesClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmRolesRoleNameCompositesClientsClientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['composites']['clients']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmRolesRoleNameCompositesClientsClientQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .roles(toValue(params2))
          .composites.clients(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmRolesRoleNameCompositesRealmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/roles/{role-name}/composites/realm',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmRolesRoleNameCompositesRealmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmRolesRoleNameCompositesRealmQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .composites.realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesRoleNameCompositesRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmRolesRoleNameCompositesRealmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['roles']>['composites']['realm']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmRolesRoleNameCompositesRealmQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .roles(toValue(params2))
          .composites.realm.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmRolesRoleNameGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/roles/{role-name}/groups',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmRolesRoleNameGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmRolesRoleNameGroupsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesRoleNameGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmRolesRoleNameGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmRolesRoleNameGroupsQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .roles(toValue(params2))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmRolesRoleNameManagementPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/roles/{role-name}/management/permissions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmRolesRoleNameManagementPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmRolesRoleNameManagementPermissionsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .management.permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesRoleNameManagementPermissions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmRolesRoleNameManagementPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmRolesRoleNameManagementPermissionsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .roles(toValue(params2))
          .management.permissions.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .management.permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmRolesRoleNameManagementPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['roles']>['management']['permissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmRolesRoleNameManagementPermissionsMutationOptions<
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

export function getRealmRolesRoleNameUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/roles/{role-name}/users',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmRolesRoleNameUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmRolesRoleNameUsersQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .roles(toValue(params2))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmRolesRoleNameUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['roles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmRolesRoleNameUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['roles']>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmRolesRoleNameUsersQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .roles(toValue(params2))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['sessions']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .sessions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmSessionsSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmSessionsSessionMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmTestLDAPConnectionMutationKey() {
  return ['{realm}', '/{realm}/testLDAPConnection', 'POST'] as const
}

export function getPostRealmTestLDAPConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testLDAPConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).testLDAPConnection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmTestLDAPConnection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testLDAPConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmTestLDAPConnectionMutationOptions<TError, TOnMutateResult>(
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

export function getPostRealmTestSMTPConnectionMutationKey() {
  return ['{realm}', '/{realm}/testSMTPConnection', 'POST'] as const
}

export function getPostRealmTestSMTPConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testSMTPConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).testSMTPConnection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmTestSMTPConnection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testSMTPConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmTestSMTPConnectionMutationOptions<TError, TOnMutateResult>(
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

export function getRealmUserStorageIdNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
) {
  return ['{realm}', '/{realm}/user-storage/{id}/name', toValue(params), toValue(params2)] as const
}

export function getRealmUserStorageIdNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUserStorageIdNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        ['user-storage'](toValue(params2))
        .name.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUserStorageIdName<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUserStorageIdNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['user-storage']>['name']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUserStorageIdNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          ['user-storage'](toValue(params2))
          .name.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['user-storage'](toValue(params2))
        ['remove-imported-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUserStorageIdRemoveImportedUsers<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUserStorageIdRemoveImportedUsersMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['user-storage'](toValue(params2))
        .sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUserStorageIdSync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['sync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUserStorageIdSyncMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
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
      const { data, error } = await client(toValue(params))
        ['user-storage'](toValue(params2))
        ['unlink-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUserStorageIdUnlinkUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['user-storage']>['unlink-users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUserStorageIdUnlinkUsersMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['user-storage']>['mappers']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        ['user-storage'](toValue(params2))
        .mappers(toValue(params3))
        .sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUserStorageParentIdMappersIdSync<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['user-storage']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['user-storage']>['mappers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUserStorageParentIdMappersIdSyncMutationOptions<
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

export function getRealmUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/users', toValue(params), keyArgs] as const
}

export function getRealmUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).users.get({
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

export function getPostRealmUsersMutationKey() {
  return ['{realm}', '/{realm}/users', 'POST'] as const
}

export function getPostRealmUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUsers<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUsersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRealmUsersManagementPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{realm}', '/{realm}/users-management-permissions', toValue(params)] as const
}

export function getRealmUsersManagementPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['users-management-permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUsersManagementPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['users-management-permissions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersManagementPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersManagementPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['users-management-permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersManagementPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['users-management-permissions'].get({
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

export function getPutRealmUsersManagementPermissionsMutationKey() {
  return ['{realm}', '/{realm}/users-management-permissions', 'PUT'] as const
}

export function getPutRealmUsersManagementPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['users-management-permissions'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmUsersManagementPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['users-management-permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmUsersManagementPermissionsMutationOptions<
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

export function getRealmUsersCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['users']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{realm}', '/{realm}/users/count', toValue(params), keyArgs] as const
}

export function getRealmUsersCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['users']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUsersCountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).users.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['users']['count']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['users']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersCountQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).users.count.get({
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

export function getRealmUsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return ['{realm}', '/{realm}/users/{id}', toValue(params), toValue(params2)] as const
}

export function getRealmUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmUsersIdMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmUsersIdMutationOptions<TError, TOnMutateResult>(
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

export function getRealmUsersIdConfiguredUserStorageCredentialTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/configured-user-storage-credential-types',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmUsersIdConfiguredUserStorageCredentialTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client>['users']
    >['configured-user-storage-credential-types']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmUsersIdConfiguredUserStorageCredentialTypesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['configured-user-storage-credential-types'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdConfiguredUserStorageCredentialTypes<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmUsersIdConfiguredUserStorageCredentialTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client>['users']
      >['configured-user-storage-credential-types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmUsersIdConfiguredUserStorageCredentialTypesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          ['configured-user-storage-credential-types'].get({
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

export function getRealmUsersIdConsentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return ['{realm}', '/{realm}/users/{id}/consents', toValue(params), toValue(params2)] as const
}

export function getRealmUsersIdConsentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdConsentsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .consents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdConsents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersIdConsentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['consents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdConsentsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          .consents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['consents']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .consents(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmUsersIdConsentsClient<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['consents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['consents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmUsersIdConsentsClientMutationOptions<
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

export function getRealmUsersIdCredentialsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return ['{realm}', '/{realm}/users/{id}/credentials', toValue(params), toValue(params2)] as const
}

export function getRealmUsersIdCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdCredentialsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdCredentials<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersIdCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdCredentialsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          .credentials.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .credentials(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmUsersIdCredentialsCredentialId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmUsersIdCredentialsCredentialIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['moveAfter']
    >[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .credentials(toValue(params3))
        .moveAfter(toValue(params4))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['credentials']>['moveAfter']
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
    getPostRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .credentials(toValue(params3))
        .moveToFirst.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUsersIdCredentialsCredentialIdMoveToFirst<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUsersIdCredentialsCredentialIdMoveToFirstMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .credentials(toValue(params3))
        .userLabel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmUsersIdCredentialsCredentialIdUserLabel<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmUsersIdCredentialsCredentialIdUserLabelMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['disable-credential-types'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmUsersIdDisableCredentialTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['disable-credential-types']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmUsersIdDisableCredentialTypesMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['execute-actions-email'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmUsersIdExecuteActionsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['execute-actions-email']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmUsersIdExecuteActionsEmailMutationOptions<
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

export function getRealmUsersIdFederatedIdentityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/federated-identity',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmUsersIdFederatedIdentityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdFederatedIdentityQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['federated-identity'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdFederatedIdentity<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersIdFederatedIdentityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['users']>['federated-identity']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdFederatedIdentityQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          ['federated-identity'].get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['federated-identity'](toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUsersIdFederatedIdentityProvider<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUsersIdFederatedIdentityProviderMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['federated-identity'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmUsersIdFederatedIdentityProvider<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['federated-identity']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmUsersIdFederatedIdentityProviderMutationOptions<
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

export function getRealmUsersIdGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/users/{id}/groups',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmUsersIdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdGroupsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersIdGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdGroupsQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmUsersIdGroupsCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{realm}',
    '/{realm}/users/{id}/groups/count',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRealmUsersIdGroupsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdGroupsCountQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .groups.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdGroupsCount<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersIdGroupsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['users']>['groups']['count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdGroupsCountQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          .groups.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .groups(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmUsersIdGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmUsersIdGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
    params3,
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .groups(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmUsersIdGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['users']>['groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmUsersIdGroupsGroupIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .impersonation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUsersIdImpersonation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['impersonation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUsersIdImpersonationMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUsersIdLogout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['logout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUsersIdLogoutMutationOptions<TError, TOnMutateResult>(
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

export function getRealmUsersIdOfflineSessionsClientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/offline-sessions/{clientId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmUsersIdOfflineSessionsClientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmUsersIdOfflineSessionsClientIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['offline-sessions'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdOfflineSessionsClientId<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmUsersIdOfflineSessionsClientIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['offline-sessions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmUsersIdOfflineSessionsClientIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          ['offline-sessions'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['reset-password'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmUsersIdResetPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['reset-password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmUsersIdResetPasswordMutationOptions<TError, TOnMutateResult>(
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

export function getRealmUsersIdRoleMappingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/role-mappings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmUsersIdRoleMappingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdRoleMappingsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdRoleMappings<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersIdRoleMappingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdRoleMappingsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          ['role-mappings'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmUsersIdRoleMappingsClientsClientQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/role-mappings/clients/{client}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmUsersIdRoleMappingsClientsClientQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmUsersIdRoleMappingsClientsClientQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].clients(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdRoleMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmUsersIdRoleMappingsClientsClientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmUsersIdRoleMappingsClientsClientQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          ['role-mappings'].clients(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].clients(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUsersIdRoleMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUsersIdRoleMappingsClientsClientMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].clients(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmUsersIdRoleMappingsClientsClient<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmUsersIdRoleMappingsClientsClientMutationOptions<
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

export function getRealmUsersIdRoleMappingsClientsClientAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/role-mappings/clients/{client}/available',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmUsersIdRoleMappingsClientsClientAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
    >['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmUsersIdRoleMappingsClientsClientAvailableQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].clients(toValue(params3))
        .available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdRoleMappingsClientsClientAvailable<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmUsersIdRoleMappingsClientsClientAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
      >['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmUsersIdRoleMappingsClientsClientAvailableQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          ['role-mappings'].clients(toValue(params3))
          .available.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmUsersIdRoleMappingsClientsClientCompositeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/role-mappings/clients/{client}/composite',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRealmUsersIdRoleMappingsClientsClientCompositeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
    >['composite']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRealmUsersIdRoleMappingsClientsClientCompositeQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].clients(toValue(params3))
        .composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdRoleMappingsClientsClientComposite<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmUsersIdRoleMappingsClientsClientCompositeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client>['users']>['role-mappings']['clients']
      >['composite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRealmUsersIdRoleMappingsClientsClientCompositeQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          ['role-mappings'].clients(toValue(params3))
          .composite.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRealmUsersIdRoleMappingsRealmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/role-mappings/realm',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmUsersIdRoleMappingsRealmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdRoleMappingsRealmQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].realm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdRoleMappingsRealm<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersIdRoleMappingsRealmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdRoleMappingsRealmQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          ['role-mappings'].realm.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].realm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRealmUsersIdRoleMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRealmUsersIdRoleMappingsRealmMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].realm.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRealmUsersIdRoleMappingsRealm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRealmUsersIdRoleMappingsRealmMutationOptions<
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

export function getRealmUsersIdRoleMappingsRealmAvailableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/role-mappings/realm/available',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmUsersIdRoleMappingsRealmAvailableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['available']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdRoleMappingsRealmAvailableQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].realm.available.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdRoleMappingsRealmAvailable<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmUsersIdRoleMappingsRealmAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['available']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdRoleMappingsRealmAvailableQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          ['role-mappings'].realm.available.get({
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

export function getRealmUsersIdRoleMappingsRealmCompositeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return [
    '{realm}',
    '/{realm}/users/{id}/role-mappings/realm/composite',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRealmUsersIdRoleMappingsRealmCompositeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['composite']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdRoleMappingsRealmCompositeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['role-mappings'].realm.composite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdRoleMappingsRealmComposite<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getRealmUsersIdRoleMappingsRealmCompositeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['users']>['role-mappings']['realm']['composite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdRoleMappingsRealmCompositeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          ['role-mappings'].realm.composite.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        ['send-verify-email'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRealmUsersIdSendVerifyEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['send-verify-email']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRealmUsersIdSendVerifyEmailMutationOptions<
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

export function getRealmUsersIdSessionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return ['{realm}', '/{realm}/users/{id}/sessions', toValue(params), toValue(params2)] as const
}

export function getRealmUsersIdSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>[0],
) {
  return {
    queryKey: computed(() => getRealmUsersIdSessionsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRealmUsersIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRealmUsersIdSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['users']>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRealmUsersIdSessionsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          .sessions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
